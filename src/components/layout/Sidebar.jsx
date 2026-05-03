import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Building2, Upload, Megaphone, BookOpen, Bell } from 'lucide-react';

const links = [
  { to: '/admin', label: 'Dashboard', Icon: LayoutDashboard, exact: true },
  { to: '/admin/companies', label: 'Companies', Icon: Building2 },
  { to: '/admin/upload-csv', label: 'Upload CSV', Icon: Upload },
  { to: '/admin/announcements', label: 'Announcements', Icon: Megaphone },
  { to: '/admin/education', label: 'Education', Icon: BookOpen },
  { to: '/admin/alerts', label: 'Risk Alerts', Icon: Bell },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-56 bg-white border-r border-slate-200 min-h-screen flex-shrink-0">
      <div className="p-4">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Admin Panel</div>
        <nav className="space-y-1">
          {links.map(({ to, label, Icon, exact }) => {
            const active = exact ? location.pathname === to : location.pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
