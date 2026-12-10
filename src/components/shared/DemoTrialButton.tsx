import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FlaskConical } from 'lucide-react';
import { isDemoModeActive, startDemoTrial } from '@/lib/demoTrial';
import { ROLE_DASHBOARDS } from '@/types/roles';
import type { AppRole } from '@/types/database';
import { DemoExpiredModal } from './DemoExpiredModal';

interface DemoTrialButtonProps {
  label?: string;
  targetRole?: AppRole;
  className?: string;
  onAfterAction?: () => void;
  hideWhenActive?: boolean;
}

export function DemoTrialButton({
  label = 'Testar Grátis 24h',
  targetRole = 'admin',
  className,
  onAfterAction,
  hideWhenActive = false,
}: DemoTrialButtonProps) {
  const navigate = useNavigate();
  const [expiredOpen, setExpiredOpen] = useState(false);

  if (hideWhenActive && isDemoModeActive()) {
    return null;
  }

  function handleClick() {
    const result = startDemoTrial(targetRole);
    if (result.expired) {
      setExpiredOpen(true);
      return;
    }
    if (onAfterAction) onAfterAction();
    navigate(ROLE_DASHBOARDS[targetRole]);
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          className ||
          'inline-flex items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-5 py-3 text-sm font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 transition-colors cursor-pointer'
        }
      >
        <FlaskConical className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </button>
      <DemoExpiredModal open={expiredOpen} onClose={() => setExpiredOpen(false)} />
    </>
  );
}
