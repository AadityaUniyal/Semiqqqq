'use client';

import Link from 'next/link';
import { Target, ArrowLeft, AlertTriangle, Cpu, CheckCircle2, ArrowRight, ShieldCheck, FileText, Terminal } from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';

export default function IncidentDetailPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/app/incidents" className="p-2 rounded-lg bg-navy-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <div className="flex items-center gap-2">
            <StatusBadge status="critical">CRITICAL</StatusBadge>
            <h1 className="text-xl font-bold text-slate-100">
              Greater London Delivery Disruption & Revenue At Risk
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">Incident ID: inc-1 • Triage: RECOMMENDATION_READY</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
            <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-primary-400" />
              <span>Root-Cause Diagnostic Synthesis</span>
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Carrier logistics backlog at Heathrow regional depot causing 34% drop in Home & Living order fulfillment velocity in Greater London.
            </p>

            <div className="p-3.5 rounded-xl bg-navy-950/70 border border-slate-800 space-y-2">
              <div className="text-xs font-semibold text-emerald-400">Recommended Governed Mitigation</div>
              <p className="text-xs text-slate-200">
                Re-route unfulfilled orders to Manchester Central logistics facility and issue 10% goodwill vouchers to delayed customers.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-3">
            <h3 className="text-sm font-semibold text-slate-200">Executive Impact Assessment</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Revenue at Risk:</span>
                <strong className="text-red-400 font-mono">$32,500.00</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Affected Orders:</span>
                <strong className="text-slate-200 font-mono">450 Units</strong>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>AI Confidence:</span>
                <strong className="text-emerald-400 font-mono">94.0%</strong>
              </div>
            </div>

            <Link
              href="/app/decisions"
              className="w-full py-2 bg-primary-500 hover:bg-blue-600 text-white rounded-lg font-medium text-xs transition-colors flex items-center justify-center gap-1.5 shadow"
            >
              <span>Approve Action in Decision Center</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
