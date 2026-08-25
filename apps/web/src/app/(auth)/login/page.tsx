import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="glass p-8 rounded-2xl w-full max-w-md shadow-2xl">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold">Sentinel<span className="text-primary-500">IQ</span></h1>
        <p className="text-slate-400 mt-2">Sign in to your account</p>
      </div>
      
      <form className="space-y-4">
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
        
        <div className="flex justify-end">
          <Link href="#" className="text-sm text-primary-500 hover:text-primary-400">Forgot password?</Link>
        </div>

        <button type="button" className="w-full py-2 bg-primary-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors">
          Sign In
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-400">
        Don't have an account? <Link href="/register" className="text-primary-500 hover:text-primary-400">Register</Link>
      </p>
    </div>
  );
}
