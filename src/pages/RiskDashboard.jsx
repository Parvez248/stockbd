import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart2, AlertTriangle, TrendingUp, ShieldCheck } from 'lucide-react';
import { companies } from '../data/companies';
import { stockPrices } from '../data/stockPrices';
import { computeCompanyIndicators } from '../utils/riskScoring';
import { formatPrice, formatChange, formatNumber } from '../utils/formatters';
import RiskBadge from '../components/RiskBadge';
import StatCard from '../components/cards/StatCard';

const pricesByCode = {};
stockPrices.forEach(p => {
  if (!pricesByCode[p.tradeCode]) pricesByCode[p.tradeCode] = [];
  pricesByCode[p.tradeCode].push(p);
});

const allIndicators = companies.map(c => ({
  company: c,
  ind: computeCompanyIndicators(c.tradeCode, pricesByCode[c.tradeCode] || []),
})).filter(x => x.ind);

const FILTERS = ['ALL', 'WATCH', 'HIGH', 'EXTREME'];

export default function RiskDashboard() {
  const [filter, setFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('risk');
  const navigate = useNavigate();

  const stats = useMemo(() => ({
    total:    allIndicators.length,
    high:     allIndicators.filter(x => x.ind.level === 'HIGH' || x.ind.level === 'EXTREME').length,
    spikes:   allIndicators.filter(x => x.ind.volRatio > 2.5).length,
    extreme:  allIndicators.filter(x => x.ind.level === 'EXTREME').length,
  }), []);

  const filtered = useMemo(() => {
    let list = filter === 'ALL'
      ? allIndicators
      : allIndicators.filter(x => x.ind.level === filter);

    if (sortBy === 'risk')   list = [...list].sort((a, b) => b.ind.riskScore - a.ind.riskScore);
    if (sortBy === 'change') list = [...list].sort((a, b) => Math.abs(b.ind.dailyChangePct) - Math.abs(a.ind.dailyChangePct));
    if (sortBy === 'volume') list = [...list].sort((a, b) => b.ind.volRatio - a.ind.volRatio);
    return list;
  }, [filter, sortBy]);

  const filterCount = (f) => f === 'ALL'
    ? allIndicators.length
    : allIndicators.filter(x => x.ind.level === f).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Risk Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Live risk overview for all tracked companies — updated daily</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Companies"  value={stats.total}   icon={ShieldCheck} color="blue" />
        <StatCard label="High Risk Today"  value={stats.high}    icon={AlertTriangle} color="orange" sub="HIGH + EXTREME" />
        <StatCard label="Volume Spikes"    value={stats.spikes}  icon={TrendingUp} color="amber" sub=">2.5x average" />
        <StatCard label="Extreme Watch"    value={stats.extreme} icon={BarChart2} color="red" />
      </div>

      {/* Filter tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 mb-4">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 flex-wrap gap-3">
          <div className="flex gap-1">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                  filter === f
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {f} <span className="opacity-70">({filterCount(f)})</span>
              </button>
            ))}
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="risk">Sort: Risk Score</option>
            <option value="change">Sort: Price Change</option>
            <option value="volume">Sort: Volume Ratio</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-slate-400 uppercase tracking-wider border-b border-slate-100">
                <th className="text-left px-4 py-3 font-medium">Company</th>
                <th className="text-right px-4 py-3 font-medium">Price</th>
                <th className="text-right px-4 py-3 font-medium">Daily Chg</th>
                <th className="text-right px-4 py-3 font-medium">Vol Ratio</th>
                <th className="text-right px-4 py-3 font-medium">RSI-14</th>
                <th className="text-right px-4 py-3 font-medium">Risk Score</th>
                <th className="text-left px-4 py-3 font-medium">Alert</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(({ company, ind }) => (
                <tr
                  key={company.id}
                  onClick={() => navigate(`/companies/${company.tradeCode}`)}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{company.tradeCode}</div>
                    <div className="text-xs text-slate-400 truncate max-w-32">{company.name}</div>
                  </td>
                  <td className="px-4 py-3 text-right font-medium">{formatPrice(ind.latestPrice)}</td>
                  <td className={`px-4 py-3 text-right font-medium ${ind.dailyChangePct >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    {formatChange(ind.dailyChangePct)}
                  </td>
                  <td className={`px-4 py-3 text-right font-medium ${ind.volRatio > 2.5 ? 'text-amber-600' : 'text-slate-700'}`}>
                    {formatNumber(ind.volRatio, 2)}x
                  </td>
                  <td className="px-4 py-3 text-right text-slate-600">
                    {ind.rsi != null ? formatNumber(ind.rsi, 1) : '—'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <div className="text-lg font-black text-slate-800">{ind.riskScore}</div>
                      <span className="text-xs text-slate-400">/100</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <RiskBadge level={ind.level} size="sm" />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-xs text-blue-600 hover:underline">View →</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
