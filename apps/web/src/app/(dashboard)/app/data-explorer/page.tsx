'use client';

import { useState } from 'react';
import { Database, Plus, RefreshCw, FileText, CheckCircle2, AlertTriangle, ShieldCheck, Sparkles, Trash2 } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { StatusBadge } from '@/components/ui/status-badge';

interface MockDataset {
  id: string;
  name: string;
  file_type: string;
  row_count: number;
  column_count: number;
  quality_score: number;
  status: 'READY' | 'PROCESSING' | 'PENDING';
  created_at: string;
  columns: Array<{ name: string; type: string; is_pii: boolean }>;
}

export default function DataExplorerPage() {
  const { currentOrg } = useAuth();
  const [isGenerating, setIsGenerating] = useState(false);
  const [datasets, setDatasets] = useState<MockDataset[]>([
    {
      id: 'd1',
      name: 'UCI Online Retail II Canonical',
      file_type: 'csv',
      row_count: 541909,
      column_count: 8,
      quality_score: 0.985,
      status: 'READY',
      created_at: '2026-08-25',
      columns: [
        { name: 'invoice_no', type: 'VARCHAR', is_pii: false },
        { name: 'invoice_date', type: 'TIMESTAMP', is_pii: false },
        { name: 'customer_id', type: 'UUID', is_pii: true },
        { name: 'product_id', type: 'UUID', is_pii: false },
        { name: 'region_id', type: 'UUID', is_pii: false },
        { name: 'quantity', type: 'INTEGER', is_pii: false },
        { name: 'unit_price', type: 'FLOAT', is_pii: false },
        { name: 'net_amount', type: 'FLOAT', is_pii: false },
      ],
    },
    {
      id: 'd2',
      name: 'Warehouse Operations & Logistics Feed',
      file_type: 'parquet',
      row_count: 128450,
      column_count: 6,
      quality_score: 0.962,
      status: 'READY',
      created_at: '2026-08-25',
      columns: [
        { name: 'order_id', type: 'VARCHAR', is_pii: false },
        { name: 'warehouse_code', type: 'VARCHAR', is_pii: false },
        { name: 'dispatch_date', type: 'TIMESTAMP', is_pii: false },
        { name: 'carrier', type: 'VARCHAR', is_pii: false },
        { name: 'fulfillment_time_hours', type: 'FLOAT', is_pii: false },
        { name: 'is_delayed', type: 'BOOLEAN', is_pii: false },
      ],
    },
  ]);

  const [selectedDataset, setSelectedDataset] = useState<MockDataset>(datasets[0]);

  const handleGenerateSample = async () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newDs: MockDataset = {
        id: `ds-${Date.now()}`,
        name: `Synthetic Enterprise Transactions ${new Date().toLocaleDateString()}`,
        file_type: 'csv',
        row_count: 75000,
        column_count: 7,
        quality_score: 0.991,
        status: 'READY',
        created_at: new Date().toISOString().split('T')[0],
        columns: [
          { name: 'transaction_id', type: 'UUID', is_pii: false },
          { name: 'customer_code', type: 'VARCHAR', is_pii: true },
          { name: 'sku', type: 'VARCHAR', is_pii: false },
          { name: 'category', type: 'VARCHAR', is_pii: false },
          { name: 'quantity', type: 'INTEGER', is_pii: false },
          { name: 'amount', type: 'FLOAT', is_pii: false },
          { name: 'timestamp', type: 'TIMESTAMP', is_pii: false },
        ],
      };
      setDatasets([newDs, ...datasets]);
      setSelectedDataset(newDs);
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
            <Database className="w-6 h-6 text-primary-400" />
            <span>Data Ingestion & Explorer</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Browse canonical datasets, inspect schemas, and manage ETL profiling pipelines.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleGenerateSample}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-500 hover:bg-blue-600 active:bg-blue-700 text-white font-medium text-sm transition-colors shadow-lg shadow-primary-500/20 disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            <span>{isGenerating ? 'Generating...' : 'Ingest UCI Retail Dataset'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Dataset list column */}
        <div className="space-y-3">
          <div className="text-xs uppercase tracking-wider font-semibold text-slate-400 px-1">
            Registered Datasets ({datasets.length})
          </div>

          {datasets.map((ds) => (
            <div
              key={ds.id}
              onClick={() => setSelectedDataset(ds)}
              className={`p-4 rounded-xl border transition-all cursor-pointer ${
                selectedDataset.id === ds.id
                  ? 'bg-navy-900 border-primary-500/60 shadow-lg shadow-primary-500/10'
                  : 'bg-navy-900/50 border-slate-800/80 hover:bg-navy-900/80 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-semibold text-sm text-slate-200 line-clamp-1">{ds.name}</h3>
                <span className="px-2 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-slate-800 text-slate-300 border border-slate-700">
                  {ds.file_type}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 mt-3 pt-3 border-t border-slate-800/80">
                <div>
                  <span className="text-slate-500 block">Rows</span>
                  <span className="font-medium text-slate-300 font-mono">{ds.row_count.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Quality</span>
                  <span className="font-medium text-emerald-400 font-mono">{(ds.quality_score * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dataset Details & Schema Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="text-xs text-primary-400 uppercase tracking-wider font-semibold font-mono">
                  {selectedDataset.file_type.toUpperCase()} DATASET
                </span>
                <h2 className="text-xl font-bold text-slate-100 mt-0.5">{selectedDataset.name}</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Tenant Scope: <span className="font-mono text-slate-300">{currentOrg?.slug || 'workspace-default'}</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Quality: {(selectedDataset.quality_score * 100).toFixed(1)}%</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-navy-950/70 border border-slate-800/80 text-center">
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Total Records</div>
                <div className="text-lg font-bold text-slate-200 font-mono mt-0.5">
                  {selectedDataset.row_count.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">Columns</div>
                <div className="text-lg font-bold text-slate-200 font-mono mt-0.5">
                  {selectedDataset.column_count}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 uppercase tracking-wider">PII Protected</div>
                <div className="text-lg font-bold text-primary-400 font-mono mt-0.5 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Active</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary-400" />
                <span>Inferred Schema & Column Attributes</span>
              </h3>

              <div className="overflow-x-auto rounded-xl border border-slate-800 bg-navy-950/50">
                <table className="w-full text-left text-xs">
                  <thead className="bg-navy-900/80 text-slate-400 uppercase tracking-wider font-mono border-b border-slate-800">
                    <tr>
                      <th className="px-4 py-3">Column Name</th>
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">PII Classification</th>
                      <th className="px-4 py-3">Governance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {selectedDataset.columns.map((col, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                        <td className="px-4 py-3 font-mono font-medium text-slate-200">{col.name}</td>
                        <td className="px-4 py-3 font-mono text-primary-400">{col.type}</td>
                        <td className="px-4 py-3">
                          {col.is_pii ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-amber-500/10 text-amber-400 border border-amber-500/30">
                              <AlertTriangle className="w-3 h-3" />
                              <span>Masked PII</span>
                            </span>
                          ) : (
                            <span className="text-slate-500">Non-sensitive</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-emerald-400">Canonical Ready</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
