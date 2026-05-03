import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { companies } from '../data/companies';
import { stockPrices } from '../data/stockPrices';
import { computeCompanyIndicators } from '../utils/riskScoring';
import CompanyCard from '../components/cards/CompanyCard';

const SECTORS = ['All', ...Array.from(new Set(companies.map(c => c.sector))).sort()];

const pricesByCode = {};
stockPrices.forEach(p => {
  if (!pricesByCode[p.tradeCode]) pricesByCode[p.tradeCode] = [];
  pricesByCode[p.tradeCode].push(p);
});

const indicators = {};
companies.forEach(c => {
  indicators[c.tradeCode] = computeCompanyIndicators(c.tradeCode, pricesByCode[c.tradeCode] || []);
});

export default function CompanyList() {
  const [search, setSearch]   = useState('');
  const [sector, setSector]   = useState('All');
  const [sort, setSort]       = useState('name');

  const filtered = useMemo(() => {
    let list = companies.filter(c => {
      const q = search.toLowerCase();
      const matchSearch = !q || c.tradeCode.toLowerCase().includes(q) || c.name.toLowerCase().includes(q);
      const matchSector = sector === 'All' || c.sector === sector;
      return matchSearch && matchSector;
    });

    if (sort === 'risk') {
      list = [...list].sort((a, b) => {
        const sa = indicators[a.tradeCode]?.riskScore ?? 0;
        const sb = indicators[b.tradeCode]?.riskScore ?? 0;
        return sb - sa;
      });
    } else {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [search, sector, sort]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Companies</h1>
        <p className="text-slate-500 text-sm mt-1">30 DSE-listed companies — click any to view risk analysis</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by code or name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-slate-400" />
          <select
            value={sector}
            onChange={e => setSector(e.target.value)}
            className="text-sm border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {SECTORS.map(s => <option key={s}>{s}</option>)}
          </select>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="text-sm border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="name">Sort: Name</option>
            <option value="risk">Sort: Risk Score ↓</option>
          </select>
        </div>
        <span className="text-xs text-slate-400">{filtered.length} companies</span>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <Search size={40} className="mx-auto mb-3 opacity-40" />
          <p>No companies found for "{search}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(c => (
            <CompanyCard key={c.id} company={c} indicator={indicators[c.tradeCode]} />
          ))}
        </div>
      )}
    </div>
  );
}
