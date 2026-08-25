import { cn } from '@/lib/utils';
import { ArrowUpIcon, ArrowDownIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  trend: 'up' | 'down';
  change: string;
  status?: 'success' | 'warning' | 'critical' | 'neutral';
}

export function MetricCard({ title, value, trend, change, status = 'neutral' }: MetricCardProps) {
  const isUp = trend === 'up';
  
  const statusColors = {
    neutral: isUp ? 'text-success-500' : 'text-critical-500',
    success: 'text-success-500',
    warning: 'text-warning-500',
    critical: 'text-critical-500'
  };

  return (
    <div className="glass p-6 rounded-xl hover:bg-slate-800/50 transition-colors cursor-default border border-slate-700/50">
      <h3 className="text-slate-400 text-sm font-medium mb-2">{title}</h3>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-bold">{value}</span>
        <div className={cn("flex items-center text-sm font-medium", statusColors[status])}>
          {isUp ? <ArrowUpIcon className="w-4 h-4 mr-1" /> : <ArrowDownIcon className="w-4 h-4 mr-1" />}
          {change}
        </div>
      </div>
    </div>
  );
}
