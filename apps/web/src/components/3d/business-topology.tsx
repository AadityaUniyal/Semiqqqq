'use client';

import { useState, useEffect } from 'react';
import { Network, Activity, Layers, RefreshCw, Zap } from 'lucide-react';

interface TopologyNode {
  id: string;
  name: string;
  category: 'Business Core' | 'Logistics' | 'Customer' | 'Finance' | 'AI Sentinel';
  x: number;
  y: number;
  status: 'healthy' | 'warning' | 'critical';
  metric: string;
  pulse?: boolean;
}

export function BusinessTopologyViewer() {
  const [activeNode, setActiveNode] = useState<TopologyNode | null>(null);

  const nodes: TopologyNode[] = [
    { id: 'n-core', name: 'Control Tower Engine', category: 'Business Core', x: 50, y: 50, status: 'healthy', metric: '$2.46M GMV' },
    { id: 'n-rev', name: 'Revenue Stream', category: 'Finance', x: 25, y: 30, status: 'healthy', metric: '+12.5% MoM' },
    { id: 'n-logistics', name: 'Greater London Logistics', category: 'Logistics', x: 75, y: 30, status: 'critical', metric: '-34% Velocity', pulse: true },
    { id: 'n-customers', name: 'Enterprise Customers', category: 'Customer', x: 25, y: 70, status: 'healthy', metric: '48,290 Accounts' },
    { id: 'n-ai', name: 'AI Incident Sentinel', category: 'AI Sentinel', x: 75, y: 70, status: 'healthy', metric: '98.5% Quality' },
  ];

  const edges = [
    { from: 'n-core', to: 'n-rev' },
    { from: 'n-core', to: 'n-logistics' },
    { from: 'n-core', to: 'n-customers' },
    { from: 'n-core', to: 'n-ai' },
    { from: 'n-logistics', to: 'n-ai' },
  ];

  return (
    <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
            <Network className="w-4 h-4 text-primary-400" />
            <span>Interactive Business Topology & Incident Propagation</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Realtime topological graph representing business entities, interdependencies, and operational risks.
          </p>
        </div>
        <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5" />
          <span>Graph Live</span>
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="relative h-72 w-full rounded-xl bg-navy-950/80 border border-slate-800/80 overflow-hidden flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full">
          {/* Grid lines background */}
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Connection Lines */}
          {edges.map((e, idx) => {
            const source = nodes.find((n) => n.id === e.from);
            const target = nodes.find((n) => n.id === e.to);
            if (!source || !target) return null;

            return (
              <line
                key={idx}
                x1={`${source.x}%`}
                y1={`${source.y}%`}
                x2={`${target.x}%`}
                y2={`${target.y}%`}
                stroke={source.status === 'critical' || target.status === 'critical' ? '#ef4444' : '#3b82f6'}
                strokeWidth="1.5"
                strokeDasharray={source.status === 'critical' || target.status === 'critical' ? '4 2' : 'none'}
                opacity="0.6"
              />
            );
          })}
        </svg>

        {/* Nodes */}
        {nodes.map((node) => (
          <div
            key={node.id}
            onClick={() => setActiveNode(node)}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
          >
            <div
              className={`px-3 py-1.5 rounded-xl border font-mono text-xs font-semibold flex items-center gap-2 transition-all shadow-xl ${
                node.status === 'critical'
                  ? 'bg-red-500/20 text-red-400 border-red-500 animate-pulse ring-2 ring-red-500/30'
                  : 'bg-navy-900 text-slate-200 border-slate-700 hover:border-primary-400 hover:scale-105'
              }`}
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  node.status === 'critical' ? 'bg-red-400' : 'bg-emerald-400'
                }`}
              ></div>
              <span>{node.name}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Node Details Bar */}
      {activeNode && (
        <div className="p-3.5 rounded-xl bg-navy-950/80 border border-slate-800 flex items-center justify-between text-xs text-slate-300">
          <div>
            <span className="font-semibold text-slate-200">{activeNode.name}</span>
            <span className="text-slate-500 ml-2 font-mono">[{activeNode.category}]</span>
          </div>
          <div className="font-mono">
            Metric: <strong className={activeNode.status === 'critical' ? 'text-red-400' : 'text-emerald-400'}>{activeNode.metric}</strong>
          </div>
        </div>
      )}
    </div>
  );
}
