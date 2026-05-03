import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogIn, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [error, setError]       = useState('');
  const { login } = useAuth();
  const navigate  = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    const result = login(email, password);
    if (result.success) navigate('/dashboard');
  }

  function useDemo(role) {
    if (role === 'admin') { setEmail('admin@stockguard.bd'); setPassword('admin123'); }
    else                  { setEmail('user@stockguard.bd');  setPassword('user123');  }
  }

  return (
    <div className="flex-1 flex items-center justify-center py-12 px-4 bg-slate-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="bg-blue-600 p-2 rounded-xl">
              <ShieldCheck size={24} className="text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Sign in to StockGuard BD</h1>
          <p className="text-slate-500 mt-1 text-sm">Demo credentials below — any email/password also works</p>
        </div>

        {/* Demo credentials */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="text-sm font-semibold text-blue-700 mb-2">Demo Accounts</div>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => useDemo('admin')} className="text-xs bg-white border border-blue-200 rounded-lg px-3 py-2 text-blue-700 hover:bg-blue-100 transition-colors text-left">
              <div className="font-semibold">Admin</div>
              <div className="text-blue-500">admin@stockguard.bd</div>
            </button>
            <button onClick={() => useDemo('user')} className="text-xs bg-white border border-blue-200 rounded-lg px-3 py-2 text-blue-700 hover:bg-blue-100 transition-colors text-left">
              <div className="font-semibold">User</div>
              <div className="text-blue-500">user@stockguard.bd</div>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          {error && <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-2">{error}</div>}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
              />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-2.5 rounded-xl hover:bg-blue-700 transition-all duration-200"
          >
            <LogIn size={16} />
            Sign In
          </button>
        </form>
        <p className="text-center text-sm text-slate-500 mt-4">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 font-medium hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}
