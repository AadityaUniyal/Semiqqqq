import { Brain, Send } from 'lucide-react';

export default function AIAnalystPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <header className="mb-6">
        <h1 className="text-3xl font-bold">AI Analyst</h1>
        <p className="text-slate-400 mt-2">Interact with your data using natural language.</p>
      </header>

      <div className="flex-1 glass rounded-xl flex flex-col overflow-hidden relative">
        <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-4 overflow-y-auto">
          <div className="p-4 bg-navy-900 rounded-full">
            <Brain className="w-12 h-12 text-accent-500" />
          </div>
          <h2 className="text-xl font-medium">Ask me anything about your business data</h2>
          <p className="text-slate-400 max-w-md">
            I can analyze trends, investigate anomalies, and generate charts based on your metrics.
          </p>
        </div>

        <div className="p-4 border-t border-slate-700/50 bg-navy-900/50 backdrop-blur-sm">
          <div className="relative max-w-4xl mx-auto">
            <input 
              type="text" 
              placeholder="Ask a business question..."
              className="w-full bg-navy-800 border border-slate-700 rounded-full py-4 pl-6 pr-14 text-white focus:outline-none focus:border-accent-500 transition-colors"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-accent-500 hover:bg-accent-600 text-white rounded-full transition-colors">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
