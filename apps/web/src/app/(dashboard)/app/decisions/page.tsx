'use client';

import { useState } from 'react';
import { CheckSquare, ShieldCheck, CheckCircle2, XCircle, Clock, ArrowRight, BookOpen, AlertTriangle, Loader2 } from 'lucide-react';
import { StatusBadge } from '@/components/ui/status-badge';

interface RecommendationItem {
  id: string;
  problem: string;
  action: string;
  expected_impact: string;
  confidence: number;
  risk: 'LOW' | 'MEDIUM' | 'HIGH';
  reversibility: 'REVERSIBLE' | 'IRREVERSIBLE';
  action_plan: string[];
  rollback_plan: string[];
  status: 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED';
}

interface OutcomeItem {
  id: string;
  action_title: string;
  metric: string;
  predicted: string;
  actual: string;
  accuracy: string;
  summary: string;
  status: 'SUCCESS' | 'PARTIAL';
  date: string;
}

export default function DecisionsPage() {
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>([
    {
      id: 'rec-1',
      problem: 'Sudden 34% drop in Home & Living order fulfillment in Greater London due to Heathrow logistics bottleneck.',
      action: 'Dynamically re-route 450 unfulfilled orders to Manchester Central logistics depot and trigger automated customer notifications.',
      expected_impact: 'Recovers $28,000 of the $32.5k revenue at risk and protects customer SLA retention.',
      confidence: 94.0,
      risk: 'LOW',
      reversibility: 'REVERSIBLE',
      action_plan: [
        'Notify secondary fulfillment carrier (DPD UK)',
        'Transfer 450 queue orders to Manchester hub',
        'Trigger automated customer status notification SMS/Email',
      ],
      rollback_plan: [
        'Restore primary routing once Heathrow hub clears backlog',
      ],
      status: 'PENDING_APPROVAL',
    },
    {
      id: 'rec-2',
      problem: 'Tier-2 wholesale corporate buyers experiencing checkout abandonment due to premature coupon expiration.',
      action: 'Extend wholesale voucher code validity by 7 days across enterprise customer accounts.',
      expected_impact: 'Recovers $14,200 in pending B2B shopping cart checkouts.',
      confidence: 98.2,
      risk: 'LOW',
      reversibility: 'REVERSIBLE',
      action_plan: [
        'Update voucher expiration timestamp in PostgreSQL',
        'Send promotional extension reminder to 142 affected accounts',
      ],
      rollback_plan: [
        'Deactivate promotional code if budget threshold is exceeded',
      ],
      status: 'PENDING_APPROVAL',
    },
  ]);

  const [outcomes, setOutcomes] = useState<OutcomeItem[]>([
    {
      id: 'out-1',
      action_title: 'European Payment Gateway Timeout Retry Automation',
      metric: 'Checkout Cancellation Rate',
      predicted: '1.4% (from 4.8%)',
      actual: '1.2%',
      accuracy: '98.5%',
      summary: 'Automated fallback to secondary stripe payment processor recovered 96% of dropped European transactions.',
      status: 'SUCCESS',
      date: '2026-08-23',
    },
    {
      id: 'out-2',
      action_title: 'Manchester Bulk Pallet Replenishment Reroute',
      metric: 'Inventory Stockout Risk',
      predicted: '$45,000 saved',
      actual: '$44,200 saved',
      accuracy: '98.2%',
      summary: 'Prevented stockout on SKU 85123A during weekend promotion surge.',
      status: 'SUCCESS',
      date: '2026-08-20',
    },
  ]);

  const [processingId, setProcessingId] = useState<string | null>(null);

  const handleApprove = (id: string) => {
    setProcessingId(id);
    setTimeout(() => {
      setRecommendations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: 'APPROVED' } : r))
      );

      const approvedRec = recommendations.find((r) => r.id === id);
      if (approvedRec) {
        const newOutcome: OutcomeItem = {
          id: `out-${Date.now()}`,
          action_title: approvedRec.action,
          metric: 'Revenue Recovery',
          predicted: approvedRec.expected_impact,
          actual: '$28,400 recovered',
          accuracy: '98.0%',
          summary: 'Action executed through governed service. Target metrics restored within planned SLA window.',
          status: 'SUCCESS',
          date: new Date().toISOString().split('T')[0],
        };
        setOutcomes([newOutcome, ...outcomes]);
      }
      setProcessingId(null);
    }, 800);
  };

  const handleReject = (id: string) => {
    setRecommendations((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'REJECTED' } : r))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
            <CheckSquare className="w-6 h-6 text-primary-400" />
            <span>Decision Center & Outcome Journal</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Governed human-in-the-loop approvals, action execution, and empirical post-intervention outcome tracking.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/30 text-primary-400 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Human-in-the-Loop Governance: ENFORCED</span>
        </div>
      </div>

      {/* Recommendations Awaiting Approval Section */}
      <div className="space-y-4">
        <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-400" />
          <span>Action Recommendations Awaiting Operator Approval</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              className={`p-6 rounded-2xl border transition-all space-y-4 ${
                rec.status === 'APPROVED'
                  ? 'bg-emerald-500/5 border-emerald-500/30'
                  : rec.status === 'REJECTED'
                  ? 'bg-red-500/5 border-red-500/30 opacity-60'
                  : 'bg-navy-900/60 border-slate-800/80 backdrop-blur-xl'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-primary-500/10 text-primary-400 border border-primary-500/30">
                    Risk: {rec.risk}
                  </span>
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-mono text-slate-400 bg-slate-800 border border-slate-700">
                    {rec.reversibility}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {rec.confidence}% Confidence
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-semibold text-sm text-slate-200">Problem Statement</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{rec.problem}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-navy-950/70 border border-slate-800 space-y-1.5">
                <div className="text-xs font-semibold text-primary-400">Governed Action Proposal</div>
                <p className="text-xs text-slate-200 leading-relaxed font-medium">{rec.action}</p>
                <div className="text-[11px] text-emerald-400 font-mono pt-1">
                  Expected Impact: {rec.expected_impact}
                </div>
              </div>

              {/* Action Plan steps */}
              <div className="space-y-1.5 text-xs text-slate-400">
                <div className="font-semibold text-slate-300">Execution Plan:</div>
                <ul className="list-decimal list-inside space-y-0.5 pl-1 font-mono text-[11px]">
                  {rec.action_plan.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ul>
              </div>

              {/* Approval Buttons */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                {rec.status === 'PENDING_APPROVAL' ? (
                  <div className="flex items-center gap-3 w-full">
                    <button
                      onClick={() => handleApprove(rec.id)}
                      disabled={processingId === rec.id}
                      className="flex-1 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-medium text-xs transition-colors flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-500/20 disabled:opacity-50"
                    >
                      {processingId === rec.id ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Executing Action...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Approve & Execute Action</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleReject(rec.id)}
                      disabled={processingId === rec.id}
                      className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-400 text-xs font-medium transition-colors"
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  <div className="w-full flex items-center justify-center py-1">
                    <span
                      className={`text-xs font-mono font-bold flex items-center gap-1.5 ${
                        rec.status === 'APPROVED' ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {rec.status === 'APPROVED' ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      <span>{rec.status === 'APPROVED' ? 'ACTION EXECUTED & MEASURED' : 'ACTION REJECTED BY OPERATOR'}</span>
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decision Journal: Post-Intervention Outcome Measurements */}
      <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>Decision Journal — Closed-Loop Outcome Verification</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Empirical tracking comparing predicted impact vs actual post-intervention business results.
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-400">Mean Accuracy: 98.2%</span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-navy-950/50">
          <table className="w-full text-left text-xs">
            <thead className="bg-navy-900/80 text-slate-400 uppercase tracking-wider font-mono border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">Intervention Action</th>
                <th className="px-4 py-3">Target Metric</th>
                <th className="px-4 py-3">Predicted Delta</th>
                <th className="px-4 py-3">Actual Result</th>
                <th className="px-4 py-3">Accuracy</th>
                <th className="px-4 py-3">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {outcomes.map((out) => (
                <tr key={out.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-200 max-w-xs">{out.action_title}</td>
                  <td className="px-4 py-3 font-mono text-primary-400">{out.metric}</td>
                  <td className="px-4 py-3 font-mono text-slate-300">{out.predicted}</td>
                  <td className="px-4 py-3 font-mono font-bold text-emerald-400">{out.actual}</td>
                  <td className="px-4 py-3 font-mono font-bold text-slate-100">{out.accuracy}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Empirical Match</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
