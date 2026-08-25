import Link from 'next/link';
import { Shield, Brain, LineChart, Database, Zap, Target } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-navy-950 flex flex-col items-center justify-center p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 z-0 opacity-50" />
      
      <div className="z-10 max-w-5xl mx-auto text-center mt-20">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Sentinel<span className="text-primary-500">IQ</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 mb-4 font-light">
          Autonomous Business Control Tower
        </p>
        <p className="max-w-2xl mx-auto text-slate-400 mb-12">
          Continuously monitor business data, detect anomalies, investigate root causes, 
          forecast impact, recommend governed actions, and measure whether those actions worked.
        </p>

        <div className="flex gap-4 justify-center mb-24">
          <Link href="/register" className="px-6 py-3 bg-primary-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors">
            Get Started
          </Link>
          <Link href="/app/control-tower" className="px-6 py-3 bg-navy-800 hover:bg-navy-700 text-white rounded-lg font-medium border border-slate-700 transition-colors">
            Try Demo
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {[
            { title: 'Control Tower', icon: <Shield className="w-6 h-6 text-primary-500" /> },
            { title: 'AI Analyst', icon: <Brain className="w-6 h-6 text-accent-500" /> },
            { title: 'Incident Investigation', icon: <Target className="w-6 h-6 text-critical-500" /> },
            { title: 'Data Quality', icon: <Database className="w-6 h-6 text-success-500" /> },
            { title: 'Predictions', icon: <LineChart className="w-6 h-6 text-warning-500" /> },
            { title: 'Simulation Lab', icon: <Zap className="w-6 h-6 text-primary-500" /> },
          ].map((feature, i) => (
            <div key={i} className="glass p-6 rounded-xl flex items-start gap-4">
              <div className="p-2 bg-navy-900 rounded-lg shrink-0">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                <p className="text-sm text-slate-400">Advanced AI-driven insights and capabilities.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
