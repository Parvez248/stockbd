import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown } from 'lucide-react';
import RiskBadge from '../RiskBadge';
import { formatPrice, formatChange } from '../../utils/formatters';

export default function CompanyCard({ company, indicator }) {
  const change = indicator?.dailyChangePct ?? 0;
  const isUp = change >= 0;

  return (
    <Link
      to={`/companies/${company.tradeCode}`}
      className="block bg-white rounded-2xl border border-slate-200 p-4 hover:border-blue-300 hover:shadow-md transition-all duration-200 group"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="font-bold text-slate-900 text-sm group-hover:text-blue-700 transition-colors">
            {company.tradeCode}
          </div>
          <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">{company.name}</div>
        </div>
        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">
          {company.sector}
        </span>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <div className="text-xl font-bold text-slate-900">
            {indicator ? formatPrice(indicator.latestPrice) : '—'}
          </div>
          <div className={`flex items-center gap-1 text-sm font-medium mt-0.5 ${isUp ? 'text-emerald-600' : 'text-red-600'}`}>
            {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {indicator ? formatChange(change) : '—'}
          </div>
        </div>
        {indicator && <RiskBadge level={indicator.level} size="sm" />}
      </div>
    </Link>
  );
}
