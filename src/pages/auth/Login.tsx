import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signIn } from '@/lib/auth';
import { ROLE_DASHBOARDS } from '@/types/roles';
import { supabase } from '@/lib/supabase';
import { DemoTrialButton } from '@/components/shared/DemoTrialButton';

import type { AppRole } from '@/types/database';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const authData = await signIn(email.trim(), password);
      if (authData?.user) {
        // Role vem SEMPRE do profile (protegido por RLS). Metadados nunca autorizam.
        let role: AppRole = 'parent';
        try {
          const { data: profile } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', authData.user.id)
            .maybeSingle();

          const profileData = profile as { role?: AppRole } | null;
          if (profileData?.role) {
            role = profileData.role;
          }
        } catch (profileErr) {
          console.warn('Profile não carregado, usando role padrão:', profileErr);
        }

        const dashboard = ROLE_DASHBOARDS[role] || '/';
        navigate(dashboard, { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch (err: any) {
      setError(err.message || 'Erro ao entrar. Verifique suas credenciais.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">Entrar</h2>
      {error && (
        <div className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground">E-mail ou Usuário</label>
        <input
          id="email"
          type="text"
          autoComplete="username"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/20"
          placeholder="Admin@diretor ou seu@email.com"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-foreground">Senha</label>
        <input
          id="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-1 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring/20"
          placeholder="••••••••"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
      >
        {loading ? 'Entrando...' : 'Entrar'}
      </button>
      <div className="flex items-center justify-between text-sm">
        <Link to="/recuperar-senha" className="text-muted-foreground hover:text-primary">
          Esqueceu a senha?
        </Link>
        <Link to="/cadastrar" className="font-medium text-primary hover:underline">
          Criar conta
        </Link>
      </div>

      <div className="relative pt-2">
        <div className="absolute inset-0 flex items-center pt-2" aria-hidden="true">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-card px-2 text-muted-foreground">
            ou experimente sem compromisso
          </span>
        </div>
      </div>

      <div className="space-y-2 text-center">
        <DemoTrialButton
          label="Testar Sistema Grátis por 24h (Modo Demo)"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-700 hover:bg-amber-500/20 transition-colors cursor-pointer"
        />
        <p className="text-xs text-muted-foreground">
          Modo demonstração: seus testes ficam apenas no navegador e não alteram o banco de dados real.
        </p>
      </div>
    </form>
  );
}