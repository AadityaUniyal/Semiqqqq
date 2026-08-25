import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'success' | 'warning' | 'critical' | 'info' | 'neutral';
  children: React.ReactNode;
}

export function StatusBadge({ status, children }: StatusBadgeProps) {
  const variants = {
    success: 'bg-success-500/10 text-success-500 border-success-500/20',
    warning: 'bg-warning-500/10 text-warning-500 border-warning-500/20',
    critical: 'bg-critical-500/10 text-critical-500 border-critical-500/20',
    info: 'bg-primary-500/10 text-primary-500 border-primary-500/20',
    neutral: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  };

  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium border", variants[status])}>
      {children}
    </span>
  );
}
