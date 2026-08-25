'use client';

import { useState } from 'react';
import { ScrollText, ShieldCheck, Search, Filter, Lock, Terminal } from 'lucide-react';

interface AuditEntry {
  id: string;
  action: string;
  actor: string;
  resource: string;
  ip_address: string;
  status: 'SUCCESS' | 'WARNING';
  timestamp: string;
  details: string;
}

export default function AuditCenterPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const logs: AuditEntry[] = [
    {
      id: 'aud-101',
      action: 'decision.approve',
      actor: 'analyst@enterprise.com (Role: OWNER)',
      resource: 'recommendation:rec-1',
      ip_address: '192.168.1.42',
      status: 'SUCCESS',
      timestamp: '2026-08-25 14:05:12 UTC',
      details: 'Approved dynamic carrier rerouting for Greater London depot.',
    },
    {
      id: 'aud-102',
      action: 'incident.investigate',
      actor: 'system.sentinel_worker',
      resource: 'incident:inc-1',
      ip_address: '127.0.0.1',
      status: 'SUCCESS',
      timestamp: '2026-08-25 14:02:01 UTC',
      details: 'Executed autonomous root-cause synthesis. Identified Heathrow logistics bottleneck.',
    },
    {
      id: 'aud-103',
      action: 'ai.query_database',
      actor: 'system.ai_planner',
      resource: 'fact_sales (tenant-scoped)',
      ip_address: '127.0.0.1',
      status: 'SUCCESS',
      timestamp: '2026-08-25 14:02:00 UTC',
      details: 'Executed read-only safe parameterized SQL. Passed SQLSafetyValidator.',
    },
    {
      id: 'aud-104',
      action: 'dataset.ingest',
      actor: 'analyst@enterprise.com',
      resource: 'dataset:uci-online-retail-2',
      ip_address: '192.168.1.42',
      status: 'SUCCESS',
      timestamp: '2026-08-25 13:45:30 UTC',
      details: 'Ingested 541,909 canonical records. Data quality validated at 98.5%.',
    },
    {
      id: 'aud-105',
      action: 'user.login',
      actor: 'analyst@enterprise.com',
      resource: 'session:jwt_access',
      ip_address: '192.168.1.42',
      status: 'SUCCESS',
      timestamp: '2026-08-25 13:30:10 UTC',
      details: 'User authenticated with bcrypt credentials and issued short-lived JWT token.',
    },
  ];

  const filteredLogs = logs.filter(
    (l) =>
      l.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.details.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
            <ScrollText className="w-6 h-6 text-primary-400" />
            <span>Audit & Compliance Center</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Immutable audit trail of security events, governed decisions, AI tool executions, and data access.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          <Lock className="w-4 h-4" />
          <span>OWASP A09 Audit Integrity: COMPLIANT</span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search audit trail by action, actor, resource, or details..."
            className="w-full pl-10 pr-4 py-2.5 bg-navy-900 border border-slate-800 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500"
          />
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-navy-950/50">
          <table className="w-full text-left text-xs">
            <thead className="bg-navy-900/80 text-slate-400 uppercase tracking-wider font-mono border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Action Event</th>
                <th className="px-4 py-3">Actor Identity</th>
                <th className="px-4 py-3">Resource Target</th>
                <th className="px-4 py-3">Audit Details</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-slate-400 whitespace-nowrap">{log.timestamp}</td>
                  <td className="px-4 py-3 font-mono font-semibold text-primary-400">{log.action}</td>
                  <td className="px-4 py-3 text-slate-200">{log.actor}</td>
                  <td className="px-4 py-3 font-mono text-slate-400">{log.resource}</td>
                  <td className="px-4 py-3 text-slate-300 max-w-sm">{log.details}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      {log.status}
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
