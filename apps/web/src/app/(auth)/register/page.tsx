import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="glass p-8 rounded-2xl w-full max-w-md shadow-2xl">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold">Sentinel<span className="text-primary-500">IQ</span></h1>
        <p className="text-slate-400 mt-2">Create a new account</p>
      </div>
      
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input 
            type="text" 
            className="w-full px-4 py-2 bg-navy-900 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500 text-white"
            placeholder="Jane Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input 
            type="email" 
            className="w-full px-4 py-2 bg-navy-900 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500 text-white"
            placeholder="you@company.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input 
            type="password" 
            className="w-full px-4 py-2 bg-navy-900 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500 text-white"
            placeholder="••••••••"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Confirm Password</label>
          <input 
            type="password" 
            className="w-full px-4 py-2 bg-navy-900 border border-slate-700 rounded-lg focus:outline-none focus:border-primary-500 text-white"
            placeholder="••••••••"
          />
        </div>

        <button type="button" className="w-full py-2 bg-primary-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors mt-6">
          Create Account
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-400">
        Already have an account? <Link href="/login" className="text-primary-500 hover:text-primary-400">Sign in</Link>
      </p>
    </div>
  );
}
