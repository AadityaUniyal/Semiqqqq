'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, CheckCircle2, Shield, ArrowRight } from 'lucide-react';

export default function VerifyEmailPage() {
  const [isVerified, setIsVerified] = useState(false);

  return (
    <div className="glass p-8 rounded-2xl w-full max-w-md shadow-2xl border border-slate-800/80 bg-navy-900/60 backdrop-blur-xl text-center space-y-6">
      <div className="inline-flex items-center justify-center p-3 bg-primary-500/10 rounded-xl text-primary-500">
        <Mail className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-slate-100">Verify Your Email</h1>
        <p className="text-xs text-slate-400">
          We have sent a cryptographic verification token to your registered work email address.
        </p>
      </div>

      {!isVerified ? (
        <div className="space-y-4">
          <button
            onClick={() => setIsVerified(true)}
            className="w-full py-2.5 bg-primary-500 hover:bg-blue-600 text-white rounded-lg font-medium text-sm transition-all"
          >
            Confirm Email Verification
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center gap-2 text-emerald-400 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Email Verified Successfully!</span>
          </div>

          <Link
            href="/onboarding"
            className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium text-sm transition-all flex items-center justify-center gap-2 shadow"
          >
            <span>Proceed to Workspace Setup</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      <p className="text-xs text-slate-500">
        Back to <Link href="/login" className="text-primary-400 hover:underline">Sign In</Link>
      </p>
    </div>
  );
}
