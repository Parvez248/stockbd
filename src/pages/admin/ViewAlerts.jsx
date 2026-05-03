import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { companies } from '../../data/companies';
import { stockPrices } from '../../data/stockPrices';
import { computeCompanyIndicators } from '../../utils/riskScoring';
import { formatPrice, formatChange, formatNumber } from '../../utils/formatters';
import RiskBadge from '../../components/RiskBadge';

const pricesByCode = {};
stockPrices.forEach(p => {
  if (!pricesByCode[p.tradeCode]) pricesByCode[p.tradeCode] = [];
  pricesByCode[p.tradeCode].push(p);
});

const allIndicators = companies.map(c => ({
  company: c,
  ind: computeCompanyIndicators(c.tradeCode, pricesByCode[c.tradeCode] || []),
})).filter(x => x.ind).sort((a, b) => b.ind.riskScore - a.ind.riskScore);

const FILTERS = ['ALL', 'EXTREME', 'HIGH', 'WATCH', 'LOW'];

export default function ViewAlerts() {
  const [filter, setFilter] = useState('ALL');
  const navigate = useNavigate();

  const filtered = filter === 'ALL' ? allIndicators : allIndicators.filter(x => x.ind.level === filter);

  return (
    <div className="flex-1 p-6 space-y-4">
      <h1 className="text-xl font-bold text-slate-900">View Risk Alerts</h1>
      <div className="flex gap-1">
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${filter === f ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
            {f} ({f === 'ALL' ? allIndicators.length : allIndicators.filter(x => x.ind.level === f).length})
          </button>
        ))}
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-100">
            <tr className="text-xs text-slate-400 uppercase tracking-wider">
              <th className="text-left px-4 py-3 font-medium">Company</th>
              <th className="text-right px-4 py-3 font-medium">Price</th>
              <th className="text-right px-4 py-3 font-medium">Change</th>
              <th className="text-right px-4 py-3 font-medium">Vol Ratio</th>
              <th className="text-right px-4 py-3 font-medium">Score</th>
              <th className="text-left px-4 py-3 font-medium">Level</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map(({ company, ind }) => (
              <tr key={company.id} onClick={() => navigate(`/companies/${company.tradeCode}`)}
                className="hover:bg-slate-50 cursor-pointer">
                <td className="px-4 py-3">
                  <div className="font-semibold text-slate-900">{company.tradeCode}</div>
                  <div className="text-xs text-slate-400 truncate max-w-36">{company.name}</div>
                </td>
                <td className="px-4 py-3 text-right">{formatPrice(ind.latestPrice)}</td>
                <td className={`px-4 py-3 text-right font-medium ${ind.dailyChangePct >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>{formatChange(ind.dailyChangePct)}</td>
                <td className={`px-4 py-3 text-right ${ind.volRatio > 2.5 ? 'text-amber-600 font-medium' : 'text-slate-700'}`}>{formatNumber(ind.volRatio, 2)}x</td>
                <td className="px-4 py-3 text-right font-bold text-slate-800">{ind.riskScore}</td>
                <td className="px-4 py-3"><RiskBadge level={ind.level} size="sm" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
