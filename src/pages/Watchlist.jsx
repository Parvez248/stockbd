import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { companies } from '../data/companies';
import { stockPrices } from '../data/stockPrices';
import { computeCompanyIndicators } from '../utils/riskScoring';
import { formatPrice, formatChange } from '../utils/formatters';
import RiskBadge from '../components/RiskBadge';

const pricesByCode = {};
stockPrices.forEach(p => {
  if (!pricesByCode[p.tradeCode]) pricesByCode[p.tradeCode] = [];
  pricesByCode[p.tradeCode].push(p);
});

export default function Watchlist() {
  const [codes, setCodes] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sg_watchlist') || '[]'); } catch { return []; }
  });

  function remove(code) {
    const next = codes.filter(c => c !== code);
    setCodes(next);
    localStorage.setItem('sg_watchlist', JSON.stringify(next));
  }

  const items = codes.map(code => {
    const company = companies.find(c => c.tradeCode === code);
    const ind     = computeCompanyIndicators(code, pricesByCode[code] || []);
    return { code, company, ind };
  }).filter(x => x.company);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-2 mb-6">
        <Star size={22} className="text-amber-500 fill-amber-400" />
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">My Watchlist</h1>
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Star size={48} className="mx-auto mb-4 text-slate-300" />
          <h3 className="font-semibold text-slate-700 mb-2">Your watchlist is empty</h3>
          <p className="text-slate-500 text-sm mb-4">Add companies from their detail page to track them here.</p>
          <Link to="/companies" className="text-blue-600 font-medium hover:underline text-sm">Browse Companies →</Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
          {items.map(({ code, company, ind }) => {
            const isUp = (ind?.dailyChangePct ?? 0) >= 0;
            return (
              <div key={code} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50 transition-colors">
                <Link to={`/companies/${code}`} className="flex-1 min-w-0">
                  <div className="font-bold text-slate-900">{code}</div>
                  <div className="text-xs text-slate-400 truncate">{company.name}</div>
                </Link>
                <div className="text-right">
                  <div className="font-semibold text-slate-900">{ind ? formatPrice(ind.latestPrice) : '—'}</div>
                  <div className={`text-xs font-medium flex items-center gap-0.5 justify-end ${isUp ? 'text-emerald-600' : 'text-red-600'}`}>
                    {isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                    {ind ? formatChange(ind.dailyChangePct) : '—'}
                  </div>
                </div>
                <div className="hidden sm:block">
                  {ind && <RiskBadge level={ind.level} size="sm" />}
                </div>
                <button
                  onClick={() => remove(code)}
                  className="text-slate-300 hover:text-red-500 transition-colors p-1"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
