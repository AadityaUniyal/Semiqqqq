import { MetricCard } from '@/components/ui/metric-card';

export default function ControlTowerPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Control Tower</h1>
        <p className="text-slate-400 mt-2">Executive overview of your business metrics.</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <MetricCard title="Revenue" value="$2.4M" trend="up" change="+12.5%" />
        <MetricCard title="Orders" value="1,240" trend="up" change="+8.2%" />
        <MetricCard title="Customers" value="48,290" trend="up" change="+2.4%" />
        <MetricCard title="Conversion Rate" value="3.2%" trend="down" change="-0.4%" />
        <MetricCard title="Revenue at Risk" value="$125k" trend="down" change="-15%" status="warning" />
        <MetricCard title="Active Incidents" value="3" trend="up" change="+2" status="critical" />
      </div>

      <div className="glass h-96 rounded-xl flex items-center justify-center mt-8">
        <p className="text-slate-400">Detailed charts and maps coming soon...</p>
      </div>
    </div>
  );
}
