import type { Session } from '@supabase/supabase-js';
import type { AppRole, Profile } from '@/types/database';

export const TRIAL_DURATION_MS = 24 * 60 * 60 * 1000; // 24 horas (1 dia)
export const DEMO_TRIAL_STORAGE_KEY = 'escola_saas_demo_trial_v1';
export const DEMO_DB_STORAGE_KEY = 'escola_saas_demo_db_v1';
export const DEMO_SITE_CONTENT_STORAGE_KEY = 'escola_saas_demo_site_content_v1';
export const DEMO_TRIAL_CHANGED_EVENT = 'demo_trial_changed';

export const DEMO_USER_ID = 'demo-user-0001';
export const DEMO_SCHOOL_ID = '00000000-0000-0000-0000-000000000001';

export interface DemoTrialState {
  startedAt: number;
  expiresAt: number;
  active: boolean;
  role: AppRole;
}

function readRawTrial(): DemoTrialState | null {
  try {
    const raw = localStorage.getItem(DEMO_TRIAL_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DemoTrialState>;
    if (typeof parsed.startedAt !== 'number' || typeof parsed.expiresAt !== 'number') {
      return null;
    }
    const role: AppRole =
      parsed.role === 'teacher' || parsed.role === 'parent' ? parsed.role : 'admin';
    return {
      startedAt: parsed.startedAt,
      expiresAt: parsed.expiresAt,
      active: Boolean(parsed.active),
      role,
    };
  } catch {
    return null;
  }
}

function writeRawTrial(state: DemoTrialState): void {
  try {
    localStorage.setItem(DEMO_TRIAL_STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Erro ao salvar estado do teste demo:', err);
  }
}

function dispatchDemoChanged(): void {
  window.dispatchEvent(new Event(DEMO_TRIAL_CHANGED_EVENT));
  window.dispatchEvent(new Event('site_content_updated'));
}

export function getDemoTrialState(): DemoTrialState | null {
  return readRawTrial();
}

export function isDemoModeActive(): boolean {
  const state = readRawTrial();
  if (!state || !state.active) return false;
  return Date.now() < state.expiresAt;
}

export function isDemoTrialExpired(): boolean {
  const state = readRawTrial();
  if (!state) return false;
  return Date.now() >= state.expiresAt;
}

export function getDemoRemainingMs(): number {
  const state = readRawTrial();
  if (!state) return 0;
  return Math.max(0, state.expiresAt - Date.now());
}

export function formatDemoRemaining(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
}

export function startDemoTrial(role: AppRole = 'admin'): { started: boolean; expired: boolean } {
  const now = Date.now();
  const existing = readRawTrial();

  // Nunca reinicia o relógio caso o teste de 24h já tenha expirado neste navegador
  if (existing && now >= existing.expiresAt) {
    writeRawTrial({ ...existing, active: false });
    dispatchDemoChanged();
    return { started: false, expired: true };
  }

  const nextState: DemoTrialState = existing
    ? { ...existing, active: true, role }
    : {
        startedAt: now,
        expiresAt: now + TRIAL_DURATION_MS,
        active: true,
        role,
      };

  writeRawTrial(nextState);
  dispatchDemoChanged();
  return { started: true, expired: false };
}

export function switchDemoRole(role: AppRole): boolean {
  const state = readRawTrial();
  if (!state || !state.active || Date.now() >= state.expiresAt) {
    return false;
  }
  writeRawTrial({ ...state, role });
  dispatchDemoChanged();
  return true;
}

export function exitDemoMode(): void {
  const state = readRawTrial();
  if (state && state.active) {
    // Mantém startedAt e expiresAt para preservar o controle de 24 horas
    writeRawTrial({ ...state, active: false });
    dispatchDemoChanged();
  }
}

export function getDemoSessionAndProfile(): { session: Session; profile: Profile } {
  const state = readRawTrial();
  const role: AppRole = state?.role ?? 'admin';
  const nowIso = new Date(state?.startedAt ?? Date.now()).toISOString();

  const roleLabels: Record<AppRole, string> = {
    admin: 'Usuário Teste • Diretor (Demo 24h)',
    teacher: 'Usuário Teste • Professor (Demo 24h)',
    parent: 'Usuário Teste • Responsável (Demo 24h)',
  };

  const profile: Profile = {
    id: DEMO_USER_ID,
    school_id: DEMO_SCHOOL_ID,
    full_name: roleLabels[role],
    email: 'demo@escola.maximosistemas.com',
    cpf: null,
    phone: '(11) 99999-0000',
    avatar_url: null,
    role,
    status: 'approved',
    created_at: nowIso,
    updated_at: nowIso,
  };

  const session = {
    access_token: 'demo-sandbox-token',
    refresh_token: 'demo-sandbox-refresh',
    expires_in: Math.max(0, Math.floor(getDemoRemainingMs() / 1000)),
    expires_at: Math.floor((state?.expiresAt ?? Date.now()) / 1000),
    token_type: 'bearer',
    user: {
      id: DEMO_USER_ID,
      aud: 'authenticated',
      role: 'authenticated',
      email: 'demo@escola.maximosistemas.com',
      app_metadata: { provider: 'demo', providers: ['demo'] },
      user_metadata: { full_name: profile.full_name, demo: true },
      created_at: nowIso,
    },
  } as unknown as Session;

  return { session, profile };
}
