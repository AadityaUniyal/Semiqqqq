'use client';

import { useState } from 'react';
import { Shield, Sparkles, AlertCircle, ArrowUpRight, TrendingUp, TrendingDown, ArrowRight, HelpCircle, CheckCircle2, X } from 'lucide-react';
import { MetricCard } from '@/components/ui/metric-card';
import { StatusBadge } from '@/components/ui/status-badge';
import { BusinessTopologyViewer } from '@/components/3d/business-topology';
import Link from 'next/link';

export default function ControlTowerPage() {
  const [whyModalMetric, setWhyModalMetric] = useState<string | null>(null);

  const whyDetails: Record<string, { title: string; explanation: string; primaryDriver: string; impact: string }> = {
    Revenue: {
      title: 'Why did Revenue change?',
      explanation: 'Revenue grew +12.5% over the past 30 days due to strong wholesale bulk reorders in Manchester and Germany, despite a localized 34% drop in Greater London during the last 48 hours.',
      primaryDriver: 'Wholesale B2B average order value increased from $480 to $690 (+43.7%).',
      impact: '+$274,000 net addition over prior month baseline.',
    },
    'Revenue at Risk': {
      title: 'Why is $125.4k Revenue at Risk?',
      explanation: 'Active logistics bottleneck at Greater London fulfillment depot delayed 450 express orders. Immediate carrier reroute action is awaiting approval in the Decision Center.',
      primaryDriver: 'Heathrow logistics carrier SLA delays (-34% regional delivery velocity).',
      impact: 'Potential $32,500 customer cancellation risk if not rerouted within 6 hours.',
    },
    'Active Incidents': {
      title: 'Active Incidents Diagnostics',
      explanation: '1 High-severity operational incident in Greater London, and 2 medium anomalies in European payment processing and checkout coupon validation.',
      primaryDriver: 'Autonomous root-cause engine identified carrier capacity limits as the root cause.',
      impact: 'AI recommendation synthesized with 94.0% confidence score.',
    },
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
              <Shield className="w-6 h-6 text-primary-400" />
              <span>Mission Control Tower</span>
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>LIVE TELEMETRY</span>
            </span>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Autonomous multi-tenant business surveillance, anomaly triage, and governed decision tower.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/app/ai-analyst"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-500 hover:bg-blue-600 active:bg-blue-700 text-white font-medium text-sm transition-colors shadow-lg shadow-primary-500/20"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask AI Analyst</span>
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid with Interactive WHY buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="relative group">
          <MetricCard title="Revenue" value="$2.46M" trend="up" change="+12.5%" status="success" />
          <button
            onClick={() => setWhyModalMetric('Revenue')}
            className="absolute top-4 right-4 px-2 py-1 rounded bg-slate-800 hover:bg-primary-500 text-[11px] font-mono font-semibold text-slate-300 hover:text-white transition-all flex items-center gap-1 shadow"
          >
            <HelpCircle className="w-3 h-3" />
            <span>WHY?</span>
          </button>
        </div>

        <div className="relative group">
          <MetricCard title="Orders" value="12,450" trend="up" change="+8.2%" status="success" />
        </div>

        <div className="relative group">
          <MetricCard title="Active Customers" value="48,290" trend="up" change="+2.4%" status="success" />
        </div>

        <div className="relative group">
          <MetricCard title="Conversion Rate" value="3.24%" trend="down" change="-0.4%" status="warning" />
        </div>

        <div className="relative group">
          <MetricCard title="Revenue at Risk" value="$125.4k" trend="down" change="-15.0%" status="warning" />
          <button
            onClick={() => setWhyModalMetric('Revenue at Risk')}
            className="absolute top-4 right-4 px-2 py-1 rounded bg-slate-800 hover:bg-amber-500 text-[11px] font-mono font-semibold text-slate-300 hover:text-white transition-all flex items-center gap-1 shadow"
          >
            <HelpCircle className="w-3 h-3" />
            <span>WHY?</span>
          </button>
        </div>

        <div className="relative group">
          <MetricCard title="Active Incidents" value="3" trend="up" change="+1" status="critical" />
          <button
            onClick={() => setWhyModalMetric('Active Incidents')}
            className="absolute top-4 right-4 px-2 py-1 rounded bg-slate-800 hover:bg-red-500 text-[11px] font-mono font-semibold text-slate-300 hover:text-white transition-all flex items-center gap-1 shadow"
          >
            <HelpCircle className="w-3 h-3" />
            <span>WHY?</span>
          </button>
        </div>
      </div>

      {/* Interactive Business Topology Graph */}
      <BusinessTopologyViewer />

      {/* Main Grid: Live Incidents & Health Decomposition */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Active Incidents Awaiting Decision */}
        <div className="lg:col-span-2 p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400" />
                <span>Autonomous Incident Stream & Root-Cause Hypotheses</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Incidents automatically investigated and ranked by impact contribution.
              </p>
            </div>
            <Link href="/app/incidents" className="text-xs text-primary-400 hover:text-primary-300 font-medium flex items-center gap-1">
              <span>View All</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="p-5 rounded-xl border border-red-500/30 bg-red-500/5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <StatusBadge status="critical">CRITICAL</StatusBadge>
                <span className="font-semibold text-sm text-slate-100">
                  Greater London Delivery Disruption & Revenue At Risk
                </span>
              </div>
              <span className="text-xs font-mono text-slate-400">Triage: RECOMMENDATION_READY</span>
            </div>

            <p className="text-xs text-slate-300">
              <span className="text-slate-400 font-medium">Root Cause:</span> Carrier logistics backlog at Heathrow regional depot causing 34% drop in Home & Living fulfillment.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-800/80 text-xs">
              <div className="flex items-center gap-4 text-slate-400 font-mono">
                <span>Impact: <strong className="text-red-400">$32,500 at risk</strong></span>
                <span>Confidence: <strong className="text-emerald-400">94.0%</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/app/decisions"
                  className="px-3 py-1.5 rounded-lg bg-primary-500 hover:bg-blue-600 text-white font-medium text-xs transition-colors flex items-center gap-1 shadow"
                >
                  <span>Review & Approve Action</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Explainable Business Health Score */}
        <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-100">Explainable Health Index</h2>
            <span className="text-lg font-bold font-mono text-emerald-400">91.2 / 100</span>
          </div>

          <div className="space-y-3 text-xs">
            {[
              { label: 'Data Quality & Governance', score: 98.4, color: 'bg-emerald-400' },
              { label: 'Revenue Growth Trajectory', score: 92.5, color: 'bg-emerald-400' },
              { label: 'Customer Retention & CSAT', score: 94.2, color: 'bg-emerald-400' },
              { label: 'Logistics & Fulfillment Health', score: 76.0, color: 'bg-amber-400' },
              { label: 'Forecast Accuracy & Stability', score: 95.0, color: 'bg-emerald-400' },
            ].map((item, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-slate-300">
                  <span>{item.label}</span>
                  <span className="font-mono font-medium">{item.score}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.score}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* "WHY?" Drilldown Modal */}
      {whyModalMetric && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="p-6 rounded-2xl border border-slate-800 bg-navy-900 shadow-2xl max-w-lg w-full space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary-400" />
                <span>{whyDetails[whyModalMetric]?.title || `Why did ${whyModalMetric} change?`}</span>
              </h3>
              <button
                onClick={() => setWhyModalMetric(null)}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <p className="leading-relaxed">
                {whyDetails[whyModalMetric]?.explanation}
              </p>

              <div className="p-3 rounded-xl bg-navy-950/70 border border-slate-800 space-y-2">
                <div className="font-semibold text-slate-200">Autonomous Evidence Findings:</div>
                <div className="text-slate-400">
                  <strong className="text-primary-400">Primary Contributor:</strong> {whyDetails[whyModalMetric]?.primaryDriver}
                </div>
                <div className="text-slate-400">
                  <strong className="text-emerald-400">Estimated Impact:</strong> {whyDetails[whyModalMetric]?.impact}
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setWhyModalMetric(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium"
              >
                Close Diagnostic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
