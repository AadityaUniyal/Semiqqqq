'use client';

import { CheckSquare, ShieldCheck, AlertCircle, CheckCircle2, TrendingUp, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { MetricCard } from '@/components/ui/metric-card';

export default function DataQualityPage() {
  const qualityMetrics = [
    { title: 'Overall Data Quality', value: '98.4%', trend: 'up' as const, change: '+1.2%', status: 'success' as const },
    { title: 'Completeness Score', value: '99.1%', trend: 'up' as const, change: '+0.5%', status: 'success' as const },
    { title: 'Uniqueness Ratio', value: '97.8%', trend: 'up' as const, change: '+0.8%', status: 'success' as const },
    { title: 'Schema Stability', value: '100%', trend: 'up' as const, change: '0.0%', status: 'success' as const },
  ];

  const qualityChecks = [
    {
      name: 'Referential Integrity & Foreign Keys',
      dataset: 'fact_sales -> dim_customers',
      status: 'PASSED',
      score: '100%',
      description: 'All customer foreign keys resolve accurately to known tenant records.',
    },
    {
      name: 'Null Values & Missingness Scan',
      dataset: 'fact_sales (invoice_date, total_amount)',
      status: 'PASSED',
      score: '99.8%',
      description: 'Zero critical missing values in mandatory monetary transaction fields.',
    },
    {
      name: 'Duplicate Transaction Detection',
      dataset: 'fact_sales (invoice_no + sku)',
      status: 'PASSED',
      score: '99.5%',
      description: 'Minimal duplicate entries detected (<0.5%), safely deduplicated in canonical staging.',
    },
    {
      name: 'PII Column Masking & Minimization',
      dataset: 'dim_customers (customer_code, email)',
      status: 'ACTIVE',
      score: '100%',
      description: 'Customer identifiers and direct contacts masked prior to analytics/AI planner retrieval.',
    },
    {
      name: 'Outlier & Range Check',
      dataset: 'fact_sales (unit_price, quantity)',
      status: 'WARNING',
      score: '94.2%',
      description: '12 transactions flagged with extreme bulk quantity (>5,000 units), triaged as valid B2B wholesale.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
            <CheckSquare className="w-6 h-6 text-emerald-400" />
            <span>Data Quality Center</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Continuous validation, anomaly profiling, schema drift monitoring, and PII governance.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Automated Quality Sentinel: ACTIVE</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {qualityMetrics.map((m, idx) => (
          <MetricCard key={idx} title={m.title} value={m.value} trend={m.trend} change={m.change} status={m.status} />
        ))}
      </div>

      {/* Breakdown Dimensions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl">
          <h2 className="text-base font-semibold text-slate-200 mb-4 flex items-center justify-between">
            <span>Quality Weights & Breakdown</span>
            <span className="text-xs font-mono text-slate-400">OWASP Baseline</span>
          </h2>

          <div className="space-y-4 text-xs">
            {[
              { label: 'Freshness & Ingestion Latency', pct: 99, weight: '20%' },
              { label: 'Completeness (Non-null)', pct: 99, weight: '20%' },
              { label: 'Type & Range Validity', pct: 98, weight: '20%' },
              { label: 'Uniqueness (No duplicates)', pct: 98, weight: '15%' },
              { label: 'Cross-table Consistency', pct: 97, weight: '15%' },
              { label: 'Schema Stability & Drift', pct: 100, weight: '10%' },
            ].map((item, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between text-slate-300">
                  <span>{item.label} <span className="text-slate-500">({item.weight})</span></span>
                  <span className="font-mono font-medium">{item.pct}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${item.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Checks Table */}
        <div className="lg:col-span-2 p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
          <h2 className="text-base font-semibold text-slate-200">
            Active Quality Checks & Rule Validations
          </h2>

          <div className="space-y-3">
            {qualityChecks.map((check, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-800/80 bg-navy-950/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-slate-200">{check.name}</span>
                    <span className="text-xs font-mono text-slate-500">[{check.dataset}]</span>
                  </div>
                  <p className="text-xs text-slate-400">{check.description}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-mono font-bold text-slate-200">{check.score}</span>
                  <span
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold font-mono uppercase tracking-wider border ${
                      check.status === 'PASSED'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : check.status === 'ACTIVE'
                        ? 'bg-primary-500/10 text-primary-400 border-primary-500/30'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    }`}
                  >
                    {check.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
