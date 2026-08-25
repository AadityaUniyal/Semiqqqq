import { Bell, User } from 'lucide-react';

export function TopBar() {
  return (
    <header className="h-16 bg-navy-900/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="font-medium text-slate-300">
        Acme Corp <span className="text-slate-600 mx-2">/</span> Production
      </div>
      
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-full hover:bg-slate-800">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full border border-navy-900"></span>
        </button>
        
        <div className="h-8 w-8 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700 cursor-pointer">
          <User className="w-4 h-4 text-slate-400" />
        </div>
      </div>
    </header>
  );
}
