'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  Shield, Brain, Target, Database, 
  LineChart, Zap, CheckSquare, ScrollText, Menu, Settings, ShieldAlert
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { name: 'Control Tower', href: '/app/control-tower', icon: Shield },
  { name: 'AI Analyst', href: '/app/ai-analyst', icon: Brain },
  { name: 'Incidents', href: '/app/incidents', icon: Target },
  { name: 'Data Explorer', href: '/app/data-explorer', icon: Database },
  { name: 'Data Quality', href: '/app/data-quality', icon: CheckSquare },
  { name: 'Predictions', href: '/app/predictions', icon: LineChart },
  { name: 'Simulations', href: '/app/simulations', icon: Zap },
  { name: 'Decisions', href: '/app/decisions', icon: CheckSquare },
  { name: 'Audit', href: '/app/audit', icon: ScrollText },
  { name: 'Settings', href: '/app/settings', icon: Settings },
  { name: 'Admin', href: '/admin', icon: ShieldAlert },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={cn(
      "bg-navy-900 border-r border-slate-800 transition-all duration-300 flex flex-col",
      collapsed ? "w-20" : "w-64"
    )}>
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
        {!collapsed && (
          <span className="text-xl font-bold">
            Sentinel<span className="text-primary-500">IQ</span>
          </span>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group",
                isActive 
                  ? "bg-primary-500/10 text-primary-500" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50",
                collapsed ? "justify-center" : ""
              )}
              title={collapsed ? item.name : undefined}
            >
              <Icon className={cn("w-5 h-5 shrink-0", isActive ? "text-primary-500" : "text-slate-400 group-hover:text-slate-200")} />
              {!collapsed && <span className="font-medium text-sm">{item.name}</span>}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
