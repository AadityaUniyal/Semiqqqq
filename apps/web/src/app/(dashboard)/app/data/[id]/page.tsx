'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Database, ArrowLeft, CheckCircle2, ShieldCheck, FileText, Download, Sparkles } from 'lucide-react';

export default function DatasetDetailPage() {
  const sampleRows = [
    { invoice: 'INV-536365', date: '2026-08-25 08:26', sku: '85123A', desc: 'WHITE HANGING HEART T-LIGHT HOLDER', qty: 6, price: '$2.55', country: 'United Kingdom' },
    { invoice: 'INV-536365', date: '2026-08-25 08:26', sku: '71053', desc: 'WHITE METAL LANTERN', qty: 6, price: '$3.39', country: 'United Kingdom' },
    { invoice: 'INV-536366', date: '2026-08-25 08:28', sku: '22632', desc: 'HAND WARMER RED RETROSPOT', qty: 12, price: '$1.85', country: 'United Kingdom' },
    { invoice: 'INV-536367', date: '2026-08-25 08:34', sku: '84879', desc: 'ASSORTED COLOUR BIRD ORNAMENT', qty: 32, price: '$1.69', country: 'France' },
    { invoice: 'INV-536368', date: '2026-08-25 08:40', sku: '22752', desc: 'SET 7 BABUSHKA NESTING BOXES', qty: 2, price: '$7.65', country: 'Germany' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/app/data-explorer" className="p-2 rounded-lg bg-navy-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Database className="w-5 h-5 text-primary-400" />
            <span>UCI Online Retail II Canonical</span>
          </h1>
          <p className="text-xs text-slate-400">Dataset ID: ds-canonical-uci • 541,909 rows • Quality: 98.5%</p>
        </div>
      </div>

      <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <FileText className="w-4 h-4 text-primary-400" />
            <span>Raw Ingestion Preview (First 5 Rows)</span>
          </h2>
          <span className="text-xs font-mono text-emerald-400">PII Masked: Active</span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-navy-950/50">
          <table className="w-full text-left text-xs">
            <thead className="bg-navy-900/80 text-slate-400 font-mono border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">Invoice No</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Stock Code</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Qty</th>
                <th className="px-4 py-3">Unit Price</th>
                <th className="px-4 py-3">Country</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300 font-mono">
              {sampleRows.map((r, i) => (
                <tr key={i} className="hover:bg-slate-800/30">
                  <td className="px-4 py-3 font-semibold text-slate-200">{r.invoice}</td>
                  <td className="px-4 py-3 text-slate-400">{r.date}</td>
                  <td className="px-4 py-3 text-primary-400">{r.sku}</td>
                  <td className="px-4 py-3 text-slate-200 font-sans">{r.desc}</td>
                  <td className="px-4 py-3">{r.qty}</td>
                  <td className="px-4 py-3 text-emerald-400">{r.price}</td>
                  <td className="px-4 py-3 text-slate-400 font-sans">{r.country}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
