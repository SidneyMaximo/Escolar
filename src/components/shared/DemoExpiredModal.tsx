import { Link } from 'react-router-dom';
import { Clock, CheckCircle2, ArrowRight, Sparkles, X } from 'lucide-react';

interface DemoExpiredProps {
  onClose?: () => void;
}

const BENEFITS = [
  'Site institucional personalizado com seu domínio',
  'Matrícula e rematrícula online com ficha em PDF',
  'Painel administrativo completo com banco de dados dedicado',
  'Portais exclusivos para professores, alunos e famílias',
];

function DemoExpiredContent({ onClose }: DemoExpiredProps) {
  return (
    <div className="relative max-w-lg w-full rounded-2xl border border-amber-500/30 bg-card p-8 text-center shadow-2xl">
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      )}

      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/15 text-amber-600 border border-amber-500/30">
        <Clock className="h-8 w-8" />
      </div>

      <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/15 px-3 py-1 text-xs font-semibold text-secondary">
        <Sparkles className="h-3.5 w-3.5" />
        Período de Demonstração Encerrado
      </span>

      <h2 className="mt-3 text-2xl font-bold text-foreground">
        Seu teste gratuito de 24 horas terminou
      </h2>

      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
        Esperamos que você tenha gostado de explorar a plataforma! Para continuar utilizando o sistema com seus dados reais salvos na nuvem, contrate agora um plano para a sua escola.
      </p>

      <ul className="mt-5 space-y-2 rounded-xl bg-muted/50 p-4 text-left text-xs text-foreground">
        {BENEFITS.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-2.5">
        <Link
          to="/contato"
          onClick={onClose}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-secondary/90 transition-colors"
        >
          Contratar Agora
          <ArrowRight className="h-4 w-4" />
        </Link>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <Link
            to="/entrar"
            onClick={onClose}
            className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors"
          >
            Já sou cliente (Entrar)
          </Link>
          <Link
            to="/"
            onClick={onClose}
            className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            Voltar ao site
          </Link>
        </div>
      </div>
    </div>
  );
}

export function DemoExpiredScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-8">
      <DemoExpiredContent />
    </div>
  );
}

export function DemoExpiredModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <DemoExpiredContent onClose={onClose} />
    </div>
  );
}
