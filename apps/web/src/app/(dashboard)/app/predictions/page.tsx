'use client';

import { useState } from 'react';
import { LineChart as LineChartIcon, TrendingDown, TrendingUp, AlertTriangle, ShieldAlert, Cpu, Sparkles, ArrowRight } from 'lucide-react';
import { MetricCard } from '@/components/ui/metric-card';
import { StatusBadge } from '@/components/ui/status-badge';

export default function PredictionsPage() {
  const [selectedHorizon, setSelectedHorizon] = useState('30');
  const [modelType, setModelType] = useState('Holt-Winters Exponential Smoothing');

  const anomalies = [
    {
      id: 'ano-1',
      metric: 'daily_revenue',
      date: '2026-08-25 14:00 UTC',
      observed: '$58,400',
      expected: '$84,500',
      z_score: '-3.42',
      severity: 'critical' as const,
      driver: 'UK-LON logistics distribution hub throughput drop (-34%)',
      investigated: true,
    },
    {
      id: 'ano-2',
      metric: 'checkout_conversion_rate',
      date: '2026-08-24 09:30 UTC',
      observed: '2.1%',
      expected: '3.4%',
      z_score: '-2.85',
      severity: 'warning' as const,
      driver: 'Wholesale tier automated discount voucher expiration',
      investigated: false,
    },
    {
      id: 'ano-3',
      metric: 'customer_order_cancellations',
      date: '2026-08-22 18:15 UTC',
      observed: '4.8%',
      expected: '1.2%',
      z_score: '+3.10',
      severity: 'critical' as const,
      driver: 'Payment gateway timeout spike on European credit cards',
      investigated: true,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
            <LineChartIcon className="w-6 h-6 text-primary-400" />
            <span>Prediction & Anomaly Center</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Continuous statistical anomaly surveillance, time-series forecasting, and revenue-at-risk projections.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-navy-900 border border-slate-800 p-1 rounded-xl text-xs">
          {['14', '30', '60'].map((d) => (
            <button
              key={d}
              onClick={() => setSelectedHorizon(d)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                selectedHorizon === d
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {d} Days Horizon
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Forecast 30-Day Revenue" value="$2.54M" trend="up" change="+4.2%" status="success" />
        <MetricCard title="Revenue at Risk" value="$125.4k" trend="down" change="-15.0%" status="warning" />
        <MetricCard title="Detected Anomalies (7d)" value="3" trend="up" change="+1" status="critical" />
        <MetricCard title="Model Confidence (95% CI)" value="94.6%" trend="up" change="+0.8%" status="success" />
      </div>

      {/* Forecast Visual Chart Card */}
      <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-100">
              Projected Revenue Trajectory & 95% Confidence Intervals
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Trained on UCI Retail canonical daily aggregates • Baseline MAE: $1,240.50
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Cpu className="w-4 h-4 text-primary-400" />
            <span>Algorithm: {modelType}</span>
          </div>
        </div>

        {/* Visual Forecast Graph Bars */}
        <div className="pt-4 pb-2">
          <div className="h-56 flex items-end gap-2 px-2 overflow-x-auto">
            {[
              { day: 'Day 1', h: 65, val: '$81k', isRisk: false },
              { day: 'Day 4', h: 68, val: '$83k', isRisk: false },
              { day: 'Day 7', h: 72, val: '$87k', isRisk: false },
              { day: 'Day 10', h: 70, val: '$85k', isRisk: false },
              { day: 'Day 13', h: 54, val: '$68k', isRisk: true },
              { day: 'Day 16', h: 52, val: '$65k', isRisk: true },
              { day: 'Day 19', h: 74, val: '$89k', isRisk: false },
              { day: 'Day 22', h: 78, val: '$92k', isRisk: false },
              { day: 'Day 25', h: 82, val: '$96k', isRisk: false },
              { day: 'Day 28', h: 86, val: '$99k', isRisk: false },
              { day: 'Day 30', h: 90, val: '$104k', isRisk: false },
            ].map((p, i) => (
              <div key={i} className="flex-1 min-w-[50px] flex flex-col items-center gap-2 group">
                <span className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  {p.val}
                </span>
                <div
                  className={`w-full rounded-t-lg transition-all ${
                    p.isRisk
                      ? 'bg-gradient-to-t from-red-500/30 to-red-500/80 border-t-2 border-red-400'
                      : 'bg-gradient-to-t from-primary-500/20 to-primary-500/70 border-t-2 border-cyan-400 group-hover:from-primary-500/40 group-hover:to-primary-500'
                  }`}
                  style={{ height: `${p.h}%` }}
                ></div>
                <span className="text-[11px] font-mono text-slate-500">{p.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Anomalies Sentinel Log */}
      <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Active Anomaly Surveillance Feed</span>
          </h2>
          <span className="text-xs font-mono text-slate-500">Autonomous Sentinel v2.4</span>
        </div>

        <div className="space-y-3">
          {anomalies.map((a) => (
            <div
              key={a.id}
              className="p-4 rounded-xl border border-slate-800/80 bg-navy-950/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-slate-700 transition-colors"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono font-semibold text-sm text-slate-200">{a.metric}</span>
                  <StatusBadge status={a.severity}>{a.severity.toUpperCase()}</StatusBadge>
                  <span className="text-xs font-mono text-slate-500">{a.date}</span>
                </div>
                <p className="text-xs text-slate-300">
                  <span className="text-slate-500">Suspected Driver:</span> {a.driver}
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono shrink-0">
                <div>
                  <span className="text-slate-500 block">Observed / Expected</span>
                  <span className="text-slate-200 font-bold">{a.observed}</span>
                  <span className="text-slate-500"> / {a.expected}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Z-Score</span>
                  <span className={a.severity === 'critical' ? 'text-red-400 font-bold' : 'text-amber-400 font-bold'}>
                    {a.z_score}σ
                  </span>
                </div>
                <a
                  href="/app/incidents"
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors flex items-center gap-1"
                >
                  <span>Investigate</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
