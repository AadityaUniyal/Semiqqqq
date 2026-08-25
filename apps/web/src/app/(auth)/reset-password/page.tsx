'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, CheckCircle2 } from 'lucide-react';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isDone, setIsDone] = useState(false);

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDone(true);
  };

  return (
    <div className="glass p-8 rounded-2xl w-full max-w-md shadow-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl text-center space-y-6">
      <div className="inline-flex items-center justify-center p-3 bg-primary-500/10 rounded-xl text-primary-500">
        <Lock className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-100">Set New Password</h1>
        <p className="text-xs text-slate-400">
          Enter your verification token and your new strong password.
        </p>
      </div>

      {!isDone ? (
        <form onSubmit={handleReset} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Reset Token
            </label>
            <input
              type="text"
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="w-full px-4 py-2.5 bg-navy-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:border-primary-500 font-mono text-xs text-white"
              placeholder="e.g. 7f8a92b0..."
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              New Password (min 8 chars)
            </label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2.5 bg-navy-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:border-primary-500 text-white text-sm"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-primary-500 hover:bg-blue-600 text-white rounded-lg font-medium text-sm transition-all shadow"
          >
            Update Password
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Password has been successfully updated!</span>
          </div>

          <Link
            href="/login"
            className="block w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium text-xs transition-colors"
          >
            Sign In with New Password
          </Link>
        </div>
      )}
    </div>
  );
}
