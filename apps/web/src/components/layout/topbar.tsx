'use client';

import { useAuth } from '@/contexts/auth-context';
import { Bell, User as UserIcon, LogOut, Building2, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function TopBar() {
  const { user, currentOrg, organizations, selectOrg, logout } = useAuth();
  const [showOrgDropdown, setShowOrgDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  return (
    <header className="h-16 bg-navy-900/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            onClick={() => setShowOrgDropdown(!showOrgDropdown)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-navy-950/70 border border-slate-800 hover:border-slate-700 text-sm font-medium text-slate-200 transition-colors"
          >
            <Building2 className="w-4 h-4 text-primary-400" />
            <span>{currentOrg?.name || 'Default Organization'}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showOrgDropdown && (
            <div className="absolute left-0 mt-2 w-56 rounded-xl bg-navy-900 border border-slate-800 shadow-2xl p-1.5 z-50">
              <div className="px-2.5 py-1 text-xs uppercase tracking-wider font-semibold text-slate-400">
                Workspaces
              </div>
              {organizations.length === 0 ? (
                <div className="px-2.5 py-2 text-xs text-slate-500">No organizations found</div>
              ) : (
                organizations.map((org) => (
                  <button
                    key={org.id}
                    onClick={() => {
                      selectOrg(org);
                      setShowOrgDropdown(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-sm transition-colors flex items-center justify-between ${
                      currentOrg?.id === org.id
                        ? 'bg-primary-500/15 text-primary-400 font-medium'
                        : 'text-slate-300 hover:bg-slate-800/60'
                    }`}
                  >
                    <span>{org.name}</span>
                    <span className="text-xs text-slate-500">{org.slug}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          aria-label="Notifications"
          className="relative p-2 text-slate-400 hover:text-slate-200 transition-colors rounded-full hover:bg-slate-800"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full border border-navy-900"></span>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="flex items-center gap-2.5 p-1 rounded-full hover:bg-slate-800/60 transition-colors"
          >
            <div className="h-8 w-8 bg-primary-500/20 text-primary-400 font-semibold text-xs rounded-full flex items-center justify-center border border-primary-500/40">
              {user?.full_name ? user.full_name.charAt(0).toUpperCase() : user?.email ? user.email.charAt(0).toUpperCase() : <UserIcon className="w-4 h-4" />}
            </div>
            <span className="text-sm text-slate-300 hidden md:inline font-medium">
              {user?.full_name || user?.email || 'User'}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:inline" />
          </button>

          {showUserDropdown && (
            <div className="absolute right-0 mt-2 w-52 rounded-xl bg-navy-900 border border-slate-800 shadow-2xl p-1.5 z-50">
              <div className="px-3 py-2 border-b border-slate-800/80 mb-1">
                <p className="text-xs font-medium text-slate-200 truncate">{user?.full_name || 'Active User'}</p>
                <p className="text-xs text-slate-500 truncate">{user?.email}</p>
              </div>
              <button
                onClick={() => {
                  setShowUserDropdown(false);
                  logout();
                }}
                className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
