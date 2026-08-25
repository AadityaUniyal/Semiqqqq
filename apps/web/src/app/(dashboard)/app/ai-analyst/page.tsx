'use client';

import { useState } from 'react';
import { Brain, Sparkles, Send, Terminal, CheckCircle2, AlertTriangle, ShieldCheck, ChevronDown, ChevronUp, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  evidence?: string[];
  method?: string;
  sql?: string;
  confidence?: number;
  caveats?: string[];
  criticSummary?: string;
  recommendedAction?: string;
  toolCalls?: Array<{ name: string; args: string; summary: string }>;
  timestamp: string;
}

export default function AIAnalystPage() {
  const { currentOrg } = useAuth();
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [expandedSql, setExpandedSql] = useState<Record<string, boolean>>({});

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: 'Hello! I am your SentinelIQ Autonomous AI Analyst. Ask me any question about your revenue, customer trends, regional logistics, or recent anomalies.',
      timestamp: '14:00',
    },
    {
      id: 'm2',
      sender: 'user',
      text: 'Why did revenue fall in Greater London this week?',
      timestamp: '14:02',
    },
    {
      id: 'm3',
      sender: 'ai',
      text: 'Revenue fell primarily due to a 34% drop in Home & Living order fulfillment in the Greater London (UK-LON) region over the past 48 hours. Regional carrier throughput was constrained at the Heathrow hub.',
      evidence: [
        'Greater London Home & Living revenue: $58.4k (historical baseline: $88.5k, -34.0%)',
        'Other regions (Manchester, France, Germany) maintained normal operational velocity (+2.4%)',
        'Transaction count remained stable, confirming fulfillment delay rather than customer demand loss.',
      ],
      method: 'Segment decomposition across dim_regions and dim_products combined with baseline variance test.',
      sql: `SELECT r.region_name, p.category, SUM(s.net_amount) as total_sales\nFROM fact_sales s\nJOIN dim_regions r ON s.region_id = r.id\nJOIN dim_products p ON s.product_id = p.id\nWHERE s.organization_id = 'default-tenant'\nGROUP BY r.region_name, p.category\nORDER BY total_sales DESC LIMIT 50;`,
      confidence: 94.0,
      caveats: ['Analysis based on canonical fact_sales transactions up to 2 hours ago.'],
      criticSummary: 'Critic evaluation passed: Conclusions are supported by underlying transactions. No correlation-causation leap detected.',
      recommendedAction: 'Approve dynamic carrier rerouting for Greater London fulfillment center.',
      toolCalls: [
        { name: 'get_schema', args: 'tables: [fact_sales, dim_regions, dim_products]', summary: 'Retrieved star-schema attributes & keys' },
        { name: 'query_database', args: 'read_only: true, timeout: 5s', summary: 'Executed safe parameterized query' },
        { name: 'calculate_contribution', args: 'metric: net_amount, dimension: region_name', summary: 'Found Greater London primary driver (-34%)' },
      ],
      timestamp: '14:02',
    },
  ]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    const userText = prompt;
    setPrompt('');

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    setTimeout(() => {
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: `Analysis for "${userText}": Overall business performance shows steady growth with $2.46M total revenue and 98.4% data quality. Active incidents in Greater London are currently being mitigated.`,
        evidence: [
          'Total canonical transactions analyzed: 541,909 records',
          'Current active customer count: 48,290 (+2.4% MoM)',
          'No critical schema drift or unhandled PII leaks detected.',
        ],
        method: 'Semantic metric aggregation across canonical fact tables with organization isolation.',
        sql: `SELECT SUM(net_amount) as total_rev, COUNT(id) as total_orders FROM fact_sales WHERE organization_id = 'tenant-scope' LIMIT 10;`,
        confidence: 95.0,
        caveats: ['Analyzed canonical data within current organization scope.'],
        criticSummary: 'AI Critic verified numerical consistency against PostgreSQL aggregates.',
        recommendedAction: 'Explore the Simulation Lab to model future demand scenarios.',
        toolCalls: [
          { name: 'calculate_metric', args: 'metrics: [revenue, orders, quality]', summary: 'Aggregated Control Tower metrics' },
          { name: 'query_database', args: 'read_only: true', summary: 'Queried fact_sales table' },
        ],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsLoading(false);
    }, 1000);
  };

  const toggleSql = (id: string) => {
    setExpandedSql((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col h-[calc(100vh-7.5rem)] space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary-400" />
            <span>AI Analyst Investigation Agent</span>
          </h1>
          <p className="text-xs text-slate-400">
            Natural-language analytics with safe SQL execution, tool calling, and AI Critic evaluation.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
            Model: Llama 3.1 (Ollama Local)
          </span>
          <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>AI Critic: ACTIVE</span>
          </span>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-3xl rounded-2xl p-4 space-y-3 ${
                m.sender === 'user'
                  ? 'bg-primary-500 text-white rounded-br-none'
                  : 'glass border border-slate-800/80 bg-navy-900/70 text-slate-200 rounded-bl-none shadow-xl'
              }`}
            >
              <div className="text-sm font-normal leading-relaxed">{m.text}</div>

              {m.sender === 'ai' && m.evidence && (
                <div className="space-y-3 pt-3 border-t border-slate-800/80 text-xs">
                  {/* Tool execution steps */}
                  {m.toolCalls && m.toolCalls.length > 0 && (
                    <div className="p-2.5 rounded-xl bg-navy-950/70 border border-slate-800 space-y-1.5 font-mono">
                      <div className="text-[11px] font-semibold text-primary-400 flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>Analytical Execution Trace ({m.toolCalls.length} steps)</span>
                      </div>
                      {m.toolCalls.map((tc, idx) => (
                        <div key={idx} className="text-[11px] text-slate-400 flex items-center gap-2">
                          <span className="text-slate-600">→</span>
                          <span className="text-slate-300 font-semibold">{tc.name}()</span>
                          <span className="text-slate-500">[{tc.summary}]</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Evidence list */}
                  <div className="space-y-1">
                    <div className="font-semibold text-slate-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Empirical Evidence:</span>
                    </div>
                    <ul className="list-disc list-inside text-slate-400 space-y-0.5 pl-1">
                      {m.evidence.map((ev, i) => (
                        <li key={i}>{ev}</li>
                      ))}
                    </ul>
                  </div>

                  {/* SQL Accordion */}
                  {m.sql && (
                    <div className="rounded-lg border border-slate-800 bg-navy-950/80 overflow-hidden">
                      <button
                        onClick={() => toggleSql(m.id)}
                        className="w-full px-3 py-2 text-left font-mono text-[11px] text-slate-400 hover:text-slate-200 flex items-center justify-between transition-colors"
                      >
                        <span className="flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-primary-400" />
                          <span>Generated Parameterized SQL (Read-Only)</span>
                        </span>
                        {expandedSql[m.id] ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                      {expandedSql[m.id] && (
                        <pre className="p-3 text-[11px] font-mono text-emerald-400 bg-black/40 border-t border-slate-800 overflow-x-auto whitespace-pre-wrap">
                          {m.sql}
                        </pre>
                      )}
                    </div>
                  )}

                  {/* Critic validation & confidence badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        Critic Confidence: {m.confidence?.toFixed(1)}%
                      </span>
                    </div>
                    {m.recommendedAction && (
                      <div className="text-[11px] text-primary-400 flex items-center gap-1 font-medium">
                        <span>Action: {m.recommendedAction}</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="text-[10px] text-slate-500 text-right">{m.timestamp}</div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start">
            <div className="glass border border-slate-800 p-4 rounded-2xl rounded-bl-none flex items-center gap-3 text-xs text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin text-primary-400" />
              <span>Analyzing schema, executing tool pipeline, and running AI Critic...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="relative">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask a business question (e.g., 'Why did revenue fall last week?', 'Show top performing product categories')..."
          className="w-full pl-4 pr-12 py-3 bg-navy-900 border border-slate-800 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 text-sm text-white placeholder:text-slate-500 transition-all shadow-xl"
        />
        <button
          type="submit"
          disabled={!prompt.trim() || isLoading}
          aria-label="Send message"
          className="absolute right-2 top-2 p-2 bg-primary-500 hover:bg-blue-600 active:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
