'use client';

import { useState } from 'react';
import Link from 'next/link';
import { KeyRound, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
  };

  return (
    <div className="glass p-8 rounded-2xl w-full max-w-md shadow-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl text-center space-y-6">
      <div className="inline-flex items-center justify-center p-3 bg-primary-500/10 rounded-xl text-primary-500">
        <KeyRound className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-100">Reset Password</h1>
        <p className="text-xs text-slate-400">
          Enter your work email address to receive password reset instructions.
        </p>
      </div>

      {!isSent ? (
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Work Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 bg-navy-950/80 border border-slate-700/80 rounded-lg focus:outline-none focus:border-primary-500 text-white text-sm"
              placeholder="analyst@enterprise.com"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-primary-500 hover:bg-blue-600 text-white rounded-lg font-medium text-sm transition-all shadow"
          >
            Send Reset Instructions
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            Password reset email sent if an account exists.
          </div>
          <Link
            href="/reset-password"
            className="block w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium text-xs transition-colors"
          >
            Have a token? Reset Password
          </Link>
        </div>
      )}

      <p className="text-xs text-slate-500">
        Back to <Link href="/login" className="text-primary-400 hover:underline">Sign In</Link>
      </p>
    </div>
  );
}
