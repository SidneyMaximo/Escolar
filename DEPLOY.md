# 🚀 Guia de Deploy — Escola Infantil SaaS

Este guia cobre a publicação da aplicação em produção. A aplicação é um SPA (Vite + React) com backend Supabase — qualquer host de sites estáticos serve o build.

---

## 1. Pré-requisitos (antes de subir)

### 1.1 Banco de dados

No Supabase Dashboard → SQL Editor, execute **nesta ordem** (se ainda não executou):

1. `supabase/schema.sql` — estrutura base + RLS
2. `supabase/site_content_migration.sql`
3. `supabase/enrollments_migration.sql`
4. `supabase/teachers_migration.sql`
5. `supabase/users_approval_migration.sql`
6. `supabase/student_projects_migration.sql`
7. `supabase/rls_consolidation_fix.sql` — **⚠️ OBRIGATÓRIO**: corrige políticas permissivas de matrículas criadas pelas migrations anteriores
8. `supabase/create-admin.sql` — cria o admin inicial (**troque a senha padrão depois e não versione este arquivo em repo público**)

Verificação final — confirme que não restam políticas permissivas:

```sql
SELECT tablename, policyname, cmd, roles
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
```

### 1.2 Autenticação (Supabase Auth)

Supabase Dashboard → Authentication → URL Configuration:

- **Site URL:** `https://seu-dominio.com`
- **Redirect URLs:** adicione `https://seu-dominio.com/**` (e `http://localhost:5173/**` para desenvolvimento)

Em Authentication → Emails: configure um SMTP real (Settings → Auth → SMTP) para que confirmação de cadastro e recuperação de senha cheguem aos usuários.

### 1.3 Variáveis de ambiente

```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key
```

**Nunca** coloque a `SERVICE_ROLE_KEY` no frontend — ela ignora RLS.

---

## 2. Build local de verificação

```bash
npm install
npm run build
npm run preview   # testa o build em http://localhost:4173
```

O `build` roda `tsc -b && vite build` — se o TypeScript apontar erro, corrija antes de subir.

---

## 3. Hospedagem

A aplicação é SPA com rotas client-side — configure o host para **rewriter todas as rotas para `index.html`**, senão `/entrar`, `/admin` etc. darão 404 ao recarregar a página.

### 3.1 Vercel (recomendado)

1. Conecte o repositório em vercel.com
2. Framework preset: **Vite**; Build: `npm run build`; Output: `dist`
3. Adicione as duas variáveis de ambiente em Settings → Environment Variables
4. Deploy

### 3.2 Netlify

Crie `netlify.toml` na raiz:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 3.3 VPS / nginx

```nginx
location / {
  root /var/www/escola-infantil-saas/dist;
  try_files $uri $uri/ /index.html;
}
```

### 3.4 Hostinger (Subdomínio — hospedagem compartilhada / hPanel)

1. No **hPanel da Hostinger**, acesse **Domínios → Subdomínios** e crie o subdomínio desejado (ex.: `escola.maximosistemas.com`).
2. Confirme que o **SSL/HTTPS gratuito** está ativado para o subdomínio.
3. No projeto local, confira o arquivo `.env` (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`, pois esses valores são embutidos no `dist/` durante o build) e execute:
   ```bash
   npm run build
   ```
   O Vite copia automaticamente `public/.htaccess` para `dist/.htaccess` (regra de rewrite SPA para evitar 404 ao recarregar `/entrar`, `/admin`, `/matricula`, etc.).
4. No hPanel, abra o **Gerenciador de Arquivos** na pasta raiz do subdomínio (geralmente `public_html/escola` ou a pasta customizada definida ao criar o subdomínio) — ou conecte via FTP.
5. Envie **todos** os arquivos e pastas de `dist/` (garantindo que `index.html`, `assets/` e `.htaccess` fiquem diretamente na raiz da pasta do subdomínio).
6. No **Supabase Dashboard → Authentication → URL Configuration**, adicione:
   - **Site URL:** `https://escola.maximosistemas.com`
   - **Redirect URLs:** `https://escola.maximosistemas.com/**`

> 💡 **Alternativa com deploy automático (Hostinger DNS + Vercel):** Se preferir publicar direto do GitHub sem subir arquivos manualmente a cada atualização, hospede o repositório na Vercel (já configurado com `vercel.json`) e, no **Editor de Zona DNS** da Hostinger, crie um registro `CNAME` com nome `escola` apontando para `cname.vercel-dns.com`.

---

## 4. Pós-deploy (checklist)

- [ ] Login do admin funciona e cai em `/admin`
- [ ] Cadastro em `/cadastrar` cria conta `pending` e mostra tela "Aguardando Liberação"
- [ ] Formulário público em `/matricula` grava na tabela `enrollments`
- [ ] Site público (Home, hero, imagens) carrega corretamente
- [ ] Recuperação de senha envia e-mail real
- [ ] `pg_policies` revisado (item 1.1)
- [ ] Dados demo de localStorage desativados/removidos do código (`escola_saas_all_users`)
- [ ] Backup automático do Supabase ativado (plano pago) ou dumps manuais periódicos

---

## 5. Domínio e HTTPS

Vercel/Netlify já entregam HTTPS. Em VPS, use Certbot (Let's Encrypt). Ative sempre `https` — o Supabase Auth exige domínio seguro para cookies de sessão.

---

## 6. Monitoramento sugerido

- **Erros de runtime:** Sentry (grátis para projetos pequenos)
- **Logs do banco:** Supabase Dashboard → Logs
- **Uptime:** UptimeRobot ou similar apontando para a Home
