import { useNavigate } from 'react-router-dom';
import { User, Mail, Shield, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-6">Profile</h1>
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center">
            <User size={28} className="text-blue-600" />
          </div>
          <div>
            <div className="font-bold text-slate-900 text-lg">{user.name || user.email.split('@')[0]}</div>
            <div className="flex items-center gap-1.5 text-sm text-slate-500">
              <Shield size={13} />
              {user.role}
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100 pt-4 space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <Mail size={16} className="text-slate-400" />
            <span className="text-slate-600">{user.email}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Shield size={16} className="text-slate-400" />
            <span className="text-slate-600">Role: <strong>{user.role}</strong></span>
          </div>
        </div>
        <div className="border-t border-slate-100 pt-4">
          <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700 mb-4">
            This is a demo account. All data is stored locally in your browser.
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 font-medium"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
