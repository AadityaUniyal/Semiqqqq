'use client';

import { useState } from 'react';
import { Zap, Play, Pause, RotateCcw, FastForward, CheckCircle2, ShieldAlert, Sparkles, Cpu, AlertTriangle, Layers } from 'lucide-react';

interface SimulationItem {
  id: string;
  name: string;
  scenario: string;
  severity: string;
  ground_truth: string;
  ai_prediction: string;
  score: number;
  status: 'COMPLETED' | 'RUNNING';
}

export default function SimulationsPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<'1x' | '10x' | '100x'>('10x');
  const [selectedScenario, setSelectedScenario] = useState('DELIVERY_DISRUPTION');
  const [currentStep, setCurrentStep] = useState(65);

  const [simulations, setSimulations] = useState<SimulationItem[]>([
    {
      id: 'sim-1',
      name: 'Heathrow Regional Depot Carrier Bottleneck',
      scenario: 'DELIVERY_DISRUPTION',
      severity: '1.35x Multiplier',
      ground_truth: 'Carrier logistics backlog at Heathrow regional depot causing delivery throughput collapse.',
      ai_prediction: 'Carrier logistics backlog at Heathrow regional depot causing fulfillment SLA breaches.',
      score: 97.5,
      status: 'COMPLETED',
    },
    {
      id: 'sim-2',
      name: 'ETL Pipeline Duplicate Row Glitch Injection',
      scenario: 'DUPLICATE_DATA_INJECTION',
      severity: '18,492 Duplicates',
      ground_truth: 'Data pipeline ETL retry bug generating 18,492 duplicate transaction rows (Data Quality Incident).',
      ai_prediction: 'DATA QUALITY INCIDENT: 18,492 duplicate transactions detected, not actual business revenue growth.',
      score: 99.0,
      status: 'COMPLETED',
    },
  ]);

  const handleInjectScenario = () => {
    setIsPlaying(true);
    setCurrentStep(10);
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsPlaying(false);
          return 100;
        }
        return prev + 15;
      });
    }, 400);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2.5">
            <Zap className="w-6 h-6 text-primary-400" />
            <span>Simulation Lab & Replay Engine</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Inject synthetic operational shocks, replay live event streams, and benchmark AI diagnostic accuracy against hidden ground truth.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/30 text-primary-400 text-xs font-semibold">
          <Sparkles className="w-4 h-4" />
          <span>Ground Truth Benchmark: ACTIVE</span>
        </div>
      </div>

      {/* Interactive Replay Engine Control Console */}
      <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-100">Live Business Replay Engine</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Streams historical and synthetic business events into SentinelIQ at accelerated velocity.
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-navy-950 border border-slate-800 rounded-lg p-1 text-xs">
              {(['1x', '10x', '100x'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSpeed(s)}
                  className={`px-2.5 py-1 rounded font-mono font-medium transition-colors ${
                    speed === s ? 'bg-primary-500 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`p-2 rounded-lg font-medium text-xs transition-colors flex items-center gap-1.5 ${
                isPlaying ? 'bg-amber-500 text-white' : 'bg-primary-500 hover:bg-blue-600 text-white'
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pause' : 'Replay'}</span>
            </button>

            <button
              onClick={() => setCurrentStep(0)}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
              title="Reset Replay"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Timeline */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-400 font-mono">
            <span>Simulation Event Stream Progress</span>
            <span className="text-primary-400 font-bold">{currentStep}% Elapsed (Simulated Day 14/30)</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary-500 to-cyan-400 rounded-full transition-all duration-300"
              style={{ width: `${currentStep}%` }}
            ></div>
          </div>
        </div>

        {/* Scenario Injection Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
              Inject Test Scenario
            </label>
            <select
              value={selectedScenario}
              onChange={(e) => setSelectedScenario(e.target.value)}
              className="w-full px-3 py-2 bg-navy-950 border border-slate-700 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-primary-500"
            >
              <option value="DELIVERY_DISRUPTION">Delivery / Logistics Depot Strike</option>
              <option value="DEMAND_SHOCK">Competitor Demand Shock (-25%)</option>
              <option value="DUPLICATE_DATA_INJECTION">ETL Duplicate Data Glitch</option>
              <option value="INVENTORY_SHORTAGE">Top SKU Supplier Stockout</option>
              <option value="SCHEMA_DRIFT">Upstream ERP Schema Drift</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
              Shock Severity Multiplier
            </label>
            <input
              type="text"
              readOnly
              value="1.5x (High Impact)"
              className="w-full px-3 py-2 bg-navy-950 border border-slate-800 rounded-lg text-xs text-slate-400 font-mono"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={handleInjectScenario}
              className="w-full py-2.5 bg-gradient-to-r from-red-500 to-amber-500 hover:from-red-600 hover:to-amber-600 text-white font-semibold text-xs rounded-lg transition-all shadow-lg shadow-red-500/20 flex items-center justify-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Inject Shock & Trigger SentinelIQ</span>
            </button>
          </div>
        </div>
      </div>

      {/* AI Benchmark Lab: Predicted vs Hidden Ground Truth Table */}
      <div className="p-6 rounded-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>AI Evaluation Lab — Accuracy vs Hidden Ground Truth</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Ground truth is strictly hidden from AI prompt context and revealed only for empirical benchmark scoring.
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-400">Benchmark Mean: 98.25%</span>
        </div>

        <div className="space-y-4">
          {simulations.map((sim) => (
            <div
              key={sim.id}
              className="p-4 rounded-xl border border-slate-800/80 bg-navy-950/50 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-slate-200">{sim.name}</span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                    {sim.scenario}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    Evaluation Match Score: {sim.score}%
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-navy-900/80 border border-slate-800 space-y-1">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                    Hidden Ground Truth (Target)
                  </span>
                  <p className="text-slate-300">{sim.ground_truth}</p>
                </div>
                <div className="p-3 rounded-lg bg-navy-900/80 border border-slate-800 space-y-1">
                  <span className="text-[11px] font-semibold text-primary-400 uppercase tracking-wider block">
                    AI Autonomous Diagnosis (Output)
                  </span>
                  <p className="text-slate-200">{sim.ai_prediction}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
