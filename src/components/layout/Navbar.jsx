import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, BarChart2, BookOpen, Search, LogIn, LogOut, User, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const navLink = (to, label, Icon) => (
    <Link
      to={to}
      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
        isActive(to)
          ? 'bg-blue-50 text-blue-700'
          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
      }`}
    >
      <Icon size={16} />
      {label}
    </Link>
  );

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <ShieldCheck size={20} className="text-white" />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-slate-900 text-base">StockGuard BD</div>
              <div className="text-xs text-slate-500 -mt-0.5">Prediction না, Protection.</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLink('/companies', 'Companies', Search)}
            {navLink('/dashboard', 'Risk Dashboard', BarChart2)}
            {navLink('/rumor-checker', 'Rumor Checker', ShieldCheck)}
            {navLink('/education', 'Education', BookOpen)}
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <>
                {user.role === 'ADMIN' && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 transition-all duration-200"
                  >
                    <LayoutDashboard size={16} />
                    Admin
                  </Link>
                )}
                <Link
                  to="/profile"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-all duration-200"
                >
                  <User size={16} />
                  <span className="hidden sm:inline">{user.name || user.email.split('@')[0]}</span>
                </Link>
                <button
                  onClick={() => { logout(); navigate('/'); }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-all duration-200"
                >
                  <LogOut size={16} />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-all duration-200"
              >
                <LogIn size={16} />
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden flex gap-1 pb-3 overflow-x-auto">
          {navLink('/companies', 'Companies', Search)}
          {navLink('/dashboard', 'Dashboard', BarChart2)}
          {navLink('/rumor-checker', 'Rumors', ShieldCheck)}
          {navLink('/education', 'Education', BookOpen)}
        </div>
      </div>
    </nav>
  );
}
