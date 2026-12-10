import { useEffect, useState } from 'react';
import type { AuthChangeEvent, Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';
import {
  DEMO_TRIAL_CHANGED_EVENT,
  getDemoSessionAndProfile,
  isDemoModeActive,
  isDemoTrialExpired,
} from '@/lib/demoTrial';
import type { Profile } from '@/types/database';

interface AuthState {
  session: Session | null;
  profile: Profile | null;
  isLoading: boolean;
  isDemo: boolean;
  isDemoExpired: boolean;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>(() => {
    if (isDemoModeActive()) {
      const { session, profile } = getDemoSessionAndProfile();
      return { session, profile, isLoading: false, isDemo: true, isDemoExpired: false };
    }
    return {
      session: null,
      profile: null,
      isLoading: true,
      isDemo: false,
      isDemoExpired: isDemoTrialExpired(),
    };
  });

  useEffect(() => {
    let mounted = true;

    async function fetchProfile(session: Session | null): Promise<Profile | null> {
      if (!session) return null;
      try {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .maybeSingle();

        if (profile) return profile;
      } catch (err) {
        console.warn('Erro ao carregar perfil do Supabase:', err);
      }

      // Fallback: SEM role/status de user_metadata.
      // Autorização vem SEMPRE da tabela profiles (protegida por RLS).
      // Sem profile, o usuário é tratado como 'parent' pendente — nunca admin.
      return {
        id: session.user.id,
        school_id: '00000000-0000-0000-0000-000000000001',
        full_name: session.user.email || 'Usuário',
        role: 'parent',
        status: 'pending',
        cpf: null,
        phone: null,
        avatar_url: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      } as Profile;
    }

    async function syncAuthState() {
      if (!mounted) return;
      if (isDemoModeActive()) {
        const { session, profile } = getDemoSessionAndProfile();
        setState({ session, profile, isLoading: false, isDemo: true, isDemoExpired: false });
        return;
      }

      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!mounted) return;

        if (session) {
          const profile = await fetchProfile(session);
          if (mounted) {
            setState({
              session,
              profile,
              isLoading: false,
              isDemo: false,
              isDemoExpired: false,
            });
          }
        } else {
          if (mounted) {
            setState({
              session: null,
              profile: null,
              isLoading: false,
              isDemo: false,
              isDemoExpired: isDemoTrialExpired(),
            });
          }
        }
      } catch (err) {
        console.warn('Erro ao buscar sessão inicial:', err);
        if (mounted) {
          setState({
            session: null,
            profile: null,
            isLoading: false,
            isDemo: false,
            isDemoExpired: isDemoTrialExpired(),
          });
        }
      }
    }

    syncAuthState();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event: AuthChangeEvent, session: Session | null) => {
        if (!mounted || isDemoModeActive()) return;

        if (session) {
          const profile = await fetchProfile(session);
          if (mounted) {
            setState({
              session,
              profile,
              isLoading: false,
              isDemo: false,
              isDemoExpired: false,
            });
          }
        } else {
          if (mounted) {
            setState({
              session: null,
              profile: null,
              isLoading: false,
              isDemo: false,
              isDemoExpired: isDemoTrialExpired(),
            });
          }
        }
      }
    );

    function handleDemoChange() {
      syncAuthState();
    }

    window.addEventListener(DEMO_TRIAL_CHANGED_EVENT, handleDemoChange);

    // Verifica expiração do período de 24h em tempo real enquanto estiver em modo demo
    const expiryTimer = window.setInterval(() => {
      if (!mounted) return;
      setState((prev) => {
        if (prev.isDemo && !isDemoModeActive()) {
          return {
            session: null,
            profile: null,
            isLoading: false,
            isDemo: false,
            isDemoExpired: true,
          };
        }
        return prev;
      });
    }, 5000);

    return () => {
      mounted = false;
      subscription.unsubscribe();
      window.removeEventListener(DEMO_TRIAL_CHANGED_EVENT, handleDemoChange);
      window.clearInterval(expiryTimer);
    };
  }, []);

  return state;
}