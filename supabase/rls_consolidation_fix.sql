-- ================================================================
-- CONSOLIDAÇÃO DE POLÍTICAS RLS (CORREÇÃO DE SEGURANÇA)
--
-- PROBLEMA: enrollments_migration.sql criou políticas permissivas
-- com nomes diferentes das do schema.sql. Como políticas RLS são
-- PERMISSIVAS (OR), qualquer usuário autenticado podia ler e
-- ALTERAR matrículas de outras famílias.
--
-- ⚠️ Execute UMA vez no Supabase (SQL Editor), depois do schema.sql.
-- ================================================================

-- === ENROLLMENTS: remover políticas permissivas e recriar seguras ===
DROP POLICY IF EXISTS "Public can insert enrollment" ON public.enrollments;
DROP POLICY IF EXISTS "Admins can view enrollments" ON public.enrollments;
DROP POLICY IF EXISTS "Admins can update enrollments" ON public.enrollments;

-- Público (anon): pode APENAS enviar pré-matrícula, sem ler nada
DROP POLICY IF EXISTS "enrollments_insert_public" ON public.enrollments;
CREATE POLICY "enrollments_insert_public"
  ON public.enrollments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Admin: gerencia apenas matrículas da própria escola
DROP POLICY IF EXISTS "enrollments_select_admin" ON public.enrollments;
CREATE POLICY "enrollments_select_admin"
  ON public.enrollments
  FOR SELECT
  TO authenticated
  USING (school_id = get_user_school_id() AND is_admin());

DROP POLICY IF EXISTS "enrollments_update_admin" ON public.enrollments;
CREATE POLICY "enrollments_update_admin"
  ON public.enrollments
  FOR UPDATE
  TO authenticated
  USING (school_id = get_user_school_id() AND is_admin())
  WITH CHECK (school_id = get_user_school_id());

DROP POLICY IF EXISTS "enrollments_delete_admin" ON public.enrollments;
CREATE POLICY "enrollments_delete_admin"
  ON public.enrollments
  FOR DELETE
  TO authenticated
  USING (school_id = get_user_school_id() AND is_admin());

-- Pai/responsável: lê apenas as próprias submissões (por e-mail)
DROP POLICY IF EXISTS "enrollments_select_parent" ON public.enrollments;
CREATE POLICY "enrollments_select_parent"
  ON public.enrollments
  FOR SELECT
  TO authenticated
  USING (
    is_parent()
    AND parent_email = (SELECT email FROM auth.users WHERE id = auth.uid())
  );

-- ================================================================
-- AUDITORIA: verifique demais migrations por políticas permissivas.
--users_approval_migration.sql e site_content_migration.sql usam
-- nomes próprios; confirme abaixo que não conflitam:
-- ================================================================

-- profiles: garantia extra de que admin só atualiza dentro da própria escola
DROP POLICY IF EXISTS "Admins can update user status and roles" ON public.profiles;
CREATE POLICY "Admins can update user status and roles"
  ON public.profiles
  FOR UPDATE
  TO authenticated
  USING (school_id = get_user_school_id() AND is_admin())
  WITH CHECK (school_id = get_user_school_id() AND is_admin());

-- Verificação final (execute à parte para conferir):
-- SELECT schemaname, tablename, policyname, cmd, roles, qual
-- FROM pg_policies
-- WHERE schemaname = 'public'
-- ORDER BY tablename, policyname;
