'use client';

import { useState } from 'react';
import { Target, AlertTriangle, ShieldCheck, CheckCircle2, ArrowRight, RefreshCw, Cpu, FileText, Sparkles } from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';
import Link from 'next/link';

interface IncidentItem {
  id: string;
  title: string;
  summary: string;
  status: 'DETECTED' | 'INVESTIGATING' | 'RECOMMENDATION_READY' | 'RESOLVED';
  severity: 'critical' | 'warning' | 'info';
  affected_kpi: string;
  impact_estimate: string;
  root_cause: string;
  confidence: number;
  recommendation: string;
  evidence: Array<{ metric: string; value: string; variance: string }>;
}

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState<IncidentItem[]>([
    {
      id: 'inc-1',
      title: 'Greater London Delivery Disruption & Revenue At Risk',
      summary: 'Sudden 34% drop in order fulfillment velocity across Home & Living category in UK-LON region.',
      status: 'RECOMMENDATION_READY',
      severity: 'critical',
      affected_kpi: 'daily_revenue',
      impact_estimate: '$32,500 at risk',
      root_cause: 'Carrier logistics backlog at Heathrow regional depot causing delivery throughput collapse.',
      confidence: 94.0,
      recommendation: 'Re-route unfulfilled orders to Manchester Central logistics facility and issue 10% goodwill vouchers to delayed customers.',
      evidence: [
        { metric: 'UK-LON Order Velocity', value: '42 units/hr', variance: '-34.0%' },
        { metric: 'Customer Cancellation Rate', value: '4.8%', variance: '+3.6%' },
        { metric: 'Carrier SLA Compliance', value: '62.5%', variance: '-28.0%' },
      ],
    },
    {
      id: 'inc-2',
      title: 'Wholesale Discount Voucher Token Expiry Anomaly',
      summary: 'Checkout drop among Tier-2 wholesale corporate buyers due to expired bulk promotional codes.',
      status: 'RECOMMENDATION_READY',
      severity: 'warning',
      affected_kpi: 'conversion_rate',
      impact_estimate: '$14,200 at risk',
      root_cause: 'Automated CRM voucher campaign expired 48 hours earlier than planned schedule.',
      confidence: 98.2,
      recommendation: 'Extend promotional coupon validity by 7 days and push in-app notification to affected accounts.',
      evidence: [
        { metric: 'Checkout Abandonment Rate', value: '18.4%', variance: '+8.2%' },
        { metric: 'Wholesale Cart Conversion', value: '2.1%', variance: '-1.3%' },
      ],
    },
  ]);

  const [selectedIncident, setSelectedIncident] = useState<IncidentItem>(incidents[0]);
  const [isInvestigating, setIsInvestigating] = useState(false);

  const handleRunInvestigation = () => {
    setIsInvestigating(true);
    setTimeout(() => {
      setIsInvestigating(false);
      setSelectedIncident((prev) => ({
        ...prev,
        status: 'RECOMMENDATION_READY',
        confidence: 96.5,
      }));
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
            <Target className="w-6 h-6 text-red-400" />
            <span>Incident Investigation Center</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Autonomous multi-dimensional triage, root-cause diagnosis, and evidence graph synthesis.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            <span>{incidents.length} Active Incidents</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Incident List column */}
        <div className="space-y-3">
          <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 px-1">
            Incident Feed ({incidents.length})
          </div>

          {incidents.map((inc) => (
            <div
              key={inc.id}
              onClick={() => setSelectedIncident(inc)}
              className={`p-4 rounded-xl border transition-all cursor-pointer space-y-2 ${
                selectedIncident.id === inc.id
                  ? 'bg-navy-900 border-primary-500/60 shadow-lg shadow-primary-500/10'
                  : 'bg-navy-900/50 border-slate-800/80 hover:bg-navy-900/80 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <StatusBadge status={inc.severity}>{inc.severity.toUpperCase()}</StatusBadge>
                <span className="text-[11px] font-mono text-slate-400">{inc.status}</span>
              </div>

              <h3 className="font-semibold text-sm text-slate-200 line-clamp-2">{inc.title}</h3>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                <span>Impact: <strong className="text-red-400 font-mono">{inc.impact_estimate}</strong></span>
                <span className="text-emerald-400 font-mono">{inc.confidence}% Conf</span>
              </div>
            </div>
          ))}
        </div>

        {/* Incident Investigation Workspace */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-800/80 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <StatusBadge status={selectedIncident.severity}>{selectedIncident.severity.toUpperCase()}</StatusBadge>
                  <span className="text-xs font-mono text-slate-400">ID: {selectedIncident.id}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-100">{selectedIncident.title}</h2>
                <p className="text-xs text-slate-400 mt-1">{selectedIncident.summary}</p>
              </div>

              <button
                onClick={handleRunInvestigation}
                disabled={isInvestigating}
                className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 active:bg-slate-600 text-slate-200 font-medium text-xs transition-colors flex items-center gap-1.5 shrink-0 disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isInvestigating ? 'animate-spin' : ''}`} />
                <span>{isInvestigating ? 'Diagnosing...' : 'Re-run Diagnosis'}</span>
              </button>
            </div>

            {/* Diagnostic Findings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-navy-950/70 border border-slate-800 space-y-2">
                <div className="text-xs font-semibold text-primary-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Synthesized Root Cause</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {selectedIncident.root_cause}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-navy-950/70 border border-slate-800 space-y-2">
                <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Recommended Governed Action</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {selectedIncident.recommendation}
                </p>
              </div>
            </div>

            {/* Evidence Metric Table */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary-400" />
                <span>Evidence Signals & Diagnostic Vectors</span>
              </h3>

              <div className="rounded-xl border border-slate-800 bg-navy-950/50 overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-navy-900/80 text-slate-400 uppercase tracking-wider font-mono border-b border-slate-800">
                    <tr>
                      <th className="px-4 py-3">Metric Signal</th>
                      <th className="px-4 py-3">Observed Value</th>
                      <th className="px-4 py-3">Variance vs Baseline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {selectedIncident.evidence.map((ev, i) => (
                      <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                        <td className="px-4 py-3 font-medium text-slate-200">{ev.metric}</td>
                        <td className="px-4 py-3 font-mono text-slate-300">{ev.value}</td>
                        <td className="px-4 py-3 font-mono font-bold text-red-400">{ev.variance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-800 text-xs">
              <div className="text-slate-400 font-mono">
                AI Confidence: <strong className="text-emerald-400">{selectedIncident.confidence.toFixed(1)}%</strong>
              </div>
              <Link
                href="/app/decisions"
                className="px-4 py-2 bg-primary-500 hover:bg-blue-600 active:bg-blue-700 text-white rounded-lg font-medium text-xs transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-primary-500/20"
              >
                <span>Proceed to Decision Center & Approve</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
