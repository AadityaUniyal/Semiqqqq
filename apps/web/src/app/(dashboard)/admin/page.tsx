'use client';

import { useState } from 'react';
import { ShieldAlert, Server, Cpu, Database, Activity, Lock, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { MetricCard } from '@/components/ui/metric-card';

export default function AdminPage() {
  const [circuitBreaker, setCircuitBreaker] = useState('CLOSED');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
            <ShieldAlert className="w-6 h-6 text-primary-400" />
            <span>Admin & Platform Observability</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Global system health, worker queue depth, AI inference latency, and security telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
          <Activity className="w-4 h-4" />
          <span>System Status: ALL SYSTEMS OPERATIONAL</span>
        </div>
      </div>

      {/* Global Telemetry Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="API Latency (p95)" value="24.5ms" trend="down" change="-2.1ms" status="success" />
        <MetricCard title="Celery Workers Online" value="2 / 2" trend="up" change="100%" status="success" />
        <MetricCard title="AI Inference Latency" value="180ms" trend="down" change="-15ms" status="success" />
        <MetricCard title="Critic Verification Rate" value="98.5%" trend="up" change="+0.5%" status="success" />
      </div>

      {/* Infrastructure & AI Health breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Infrastructure Card */}
        <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <Server className="w-4 h-4 text-primary-400" />
            <span>Core Infrastructure & Queue Subsystems</span>
          </h2>

          <div className="space-y-3 text-xs">
            {[
              { name: 'PostgreSQL / Neon Database Engine', status: 'CONNECTED', latency: '4.2ms' },
              { name: 'Redis Cache & Event Gateway', status: 'CONNECTED', latency: '0.8ms' },
              { name: 'Celery Ingestion / ML Background Worker', status: 'ACTIVE (0 in queue)', latency: 'Healthy' },
              { name: 'Server-Sent Events (SSE) Realtime Stream', status: 'STREAMING', latency: 'Active' },
            ].map((sub, i) => (
              <div key={i} className="p-3 rounded-xl bg-navy-950/70 border border-slate-800 flex items-center justify-between">
                <span className="font-medium text-slate-200">{sub.name}</span>
                <div className="flex items-center gap-3 font-mono">
                  <span className="text-slate-400">{sub.latency}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {sub.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI & Model Governor Card */}
        <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>AI Model Governor & Circuit Breaker</span>
            </h2>
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              CB: {circuitBreaker}
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-navy-950/70 border border-slate-800 space-y-1">
              <div className="text-slate-500 uppercase text-[10px] font-semibold">Active LLM Provider</div>
              <div className="text-slate-200 font-mono font-medium">Ollama (Open-Weight Llama 3.1 8B Instruct)</div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-navy-950/70 border border-slate-800">
                <div className="text-slate-500 uppercase text-[10px] font-semibold">24h Queries</div>
                <div className="text-lg font-bold text-slate-200 font-mono mt-0.5">142</div>
              </div>
              <div className="p-3 rounded-xl bg-navy-950/70 border border-slate-800">
                <div className="text-slate-500 uppercase text-[10px] font-semibold">SQL Rejections (Safety)</div>
                <div className="text-lg font-bold text-emerald-400 font-mono mt-0.5">0</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
