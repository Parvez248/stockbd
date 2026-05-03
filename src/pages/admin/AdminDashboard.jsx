import { Link } from 'react-router-dom';
import { Building2, Upload, Megaphone, BookOpen, Bell, BarChart2 } from 'lucide-react';
import { companies } from '../../data/companies';
import { stockPrices } from '../../data/stockPrices';
import { computeCompanyIndicators } from '../../utils/riskScoring';
import StatCard from '../../components/cards/StatCard';

const pricesByCode = {};
stockPrices.forEach(p => {
  if (!pricesByCode[p.tradeCode]) pricesByCode[p.tradeCode] = [];
  pricesByCode[p.tradeCode].push(p);
});

const allIndicators = companies.map(c => computeCompanyIndicators(c.tradeCode, pricesByCode[c.tradeCode] || [])).filter(Boolean);
const highRisk = allIndicators.filter(i => i.level === 'HIGH' || i.level === 'EXTREME').length;

const quickActions = [
  { to: '/admin/companies',     label: 'Manage Companies',    Icon: Building2,  color: 'blue',   desc: `${companies.length} companies listed` },
  { to: '/admin/upload-csv',    label: 'Upload Stock CSV',    Icon: Upload,     color: 'emerald',desc: 'Import price data' },
  { to: '/admin/announcements', label: 'Manage Announcements',Icon: Megaphone,  color: 'amber',  desc: '10 announcements' },
  { to: '/admin/education',     label: 'Manage Education',    Icon: BookOpen,   color: 'purple', desc: '15 articles' },
  { to: '/admin/alerts',        label: 'View Risk Alerts',    Icon: Bell,       color: 'red',    desc: `${highRisk} high-risk today` },
];

const colorMap = {
  blue:    { bg: 'bg-blue-50',    icon: 'text-blue-600' },
  emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600' },
  amber:   { bg: 'bg-amber-50',   icon: 'text-amber-600' },
  purple:  { bg: 'bg-purple-50',  icon: 'text-purple-600' },
  red:     { bg: 'bg-red-50',     icon: 'text-red-600' },
};

export default function AdminDashboard() {
  return (
    <div className="flex-1 p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Admin Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Manage StockGuard BD platform content</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Companies"  value={companies.length} icon={Building2}  color="blue"   />
        <StatCard label="High Risk Alerts" value={highRisk}         icon={Bell}       color="red"    />
        <StatCard label="Articles"         value={15}               icon={BookOpen}   color="purple" />
        <StatCard label="Announcements"    value={10}               icon={Megaphone}  color="amber"  />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickActions.map(({ to, label, Icon, color, desc }) => {
          const c = colorMap[color];
          return (
            <Link
              key={to}
              to={to}
              className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-md transition-all duration-200 group"
            >
              <div className={`${c.bg} ${c.icon} w-11 h-11 rounded-xl flex items-center justify-center mb-3`}>
                <Icon size={20} />
              </div>
              <div className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{label}</div>
              <div className="text-xs text-slate-400 mt-0.5">{desc}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
