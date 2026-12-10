import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clock, FlaskConical, LogOut, Sparkles } from 'lucide-react';
import {
  DEMO_TRIAL_CHANGED_EVENT,
  exitDemoMode,
  formatDemoRemaining,
  getDemoRemainingMs,
  getDemoTrialState,
  isDemoModeActive,
  switchDemoRole,
} from '@/lib/demoTrial';
import { ROLE_DASHBOARDS } from '@/types/roles';
import type { AppRole } from '@/types/database';
import { cn } from '@/lib/utils';

const ROLE_SWITCH_OPTIONS: Array<{ role: AppRole; label: string }> = [
  { role: 'admin', label: 'Admin' },
  { role: 'teacher', label: 'Professor' },
  { role: 'parent', label: 'Pais' },
];

export function DemoBanner() {
  const navigate = useNavigate();
  const [active, setActive] = useState(isDemoModeActive);
  const [remainingMs, setRemainingMs] = useState(getDemoRemainingMs);
  const [currentRole, setCurrentRole] = useState<AppRole>(() => getDemoTrialState()?.role ?? 'admin');

  useEffect(() => {
    function refresh() {
      const isNowActive = isDemoModeActive();
      setActive(isNowActive);
      setRemainingMs(getDemoRemainingMs());
      setCurrentRole(getDemoTrialState()?.role ?? 'admin');
    }

    refresh();
    window.addEventListener(DEMO_TRIAL_CHANGED_EVENT, refresh);
    const timer = window.setInterval(refresh, 1000);

    return () => {
      window.removeEventListener(DEMO_TRIAL_CHANGED_EVENT, refresh);
      window.clearInterval(timer);
    };
  }, []);

  if (!active) return null;

  function handleRoleSwitch(role: AppRole) {
    if (switchDemoRole(role)) {
      setCurrentRole(role);
      navigate(ROLE_DASHBOARDS[role]);
    }
  }

  function handleExit() {
    exitDemoMode();
    navigate('/');
  }

  return (
    <div className="border-b border-amber-500/30 bg-amber-500/15 px-3 py-2 text-xs text-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
            <FlaskConical className="h-3 w-3" />
            Modo Demo
          </span>
          <span className="text-muted-foreground hidden sm:inline">
            Ambiente de teste isolado (não altera o banco de dados real)
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-card/80 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-300">
            <Clock className="h-3 w-3" />
            Restam {formatDemoRemaining(remainingMs)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-muted-foreground mr-1 hidden md:inline">
            Testar perfil:
          </span>
          <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
            {ROLE_SWITCH_OPTIONS.map((item) => (
              <button
                key={item.role}
                type="button"
                onClick={() => handleRoleSwitch(item.role)}
                className={cn(
                  'rounded-md px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer',
                  currentRole === item.role
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <Link
            to="/contato"
            className="inline-flex items-center gap-1 rounded-lg bg-secondary px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-secondary/90 transition-colors"
          >
            <Sparkles className="h-3 w-3" />
            Contratar
          </Link>

          <button
            type="button"
            onClick={handleExit}
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors cursor-pointer"
          >
            <LogOut className="h-3 w-3" />
            Sair da Demo
          </button>
        </div>
      </div>
    </div>
  );
}
