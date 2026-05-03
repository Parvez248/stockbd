import { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, Star, StarOff, ArrowLeft, AlertTriangle, Info } from 'lucide-react';
import { companies } from '../data/companies';
import { stockPrices } from '../data/stockPrices';
import { announcements } from '../data/announcements';
import { computeCompanyIndicators } from '../utils/riskScoring';
import { formatPrice, formatChange, formatVolume, formatNumber, formatDate } from '../utils/formatters';
import RiskBadge from '../components/RiskBadge';
import RiskGauge from '../components/charts/RiskGauge';
import PriceChart from '../components/charts/PriceChart';
import VolumeChart from '../components/charts/VolumeChart';
import IndicatorCard from '../components/cards/IndicatorCard';
import Disclaimer from '../components/ui/Disclaimer';

const RISK_BG = {
  LOW:     'bg-emerald-50 border-emerald-200',
  WATCH:   'bg-amber-50   border-amber-200',
  HIGH:    'bg-orange-50  border-orange-200',
  EXTREME: 'bg-red-50     border-red-200',
};
const RISK_TITLE = {
  LOW:     'text-emerald-800',
  WATCH:   'text-amber-800',
  HIGH:    'text-orange-800',
  EXTREME: 'text-red-800',
};

function AnnouncementTypeBadge({ type }) {
  const map = {
    Dividend:       'bg-emerald-100 text-emerald-700',
    'Rights Issue':  'bg-blue-100   text-blue-700',
    EGM:            'bg-purple-100 text-purple-700',
    'Price Sensitive':'bg-red-100   text-red-700',
    Earnings:       'bg-amber-100  text-amber-700',
    Suspension:     'bg-slate-100  text-slate-700',
  };
  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${map[type] || 'bg-slate-100 text-slate-600'}`}>
      {type}
    </span>
  );
}

export default function CompanyDetail() {
  const { tradeCode } = useParams();
  const navigate = useNavigate();

  const company = companies.find(c => c.tradeCode === tradeCode);
  const prices  = stockPrices.filter(p => p.tradeCode === tradeCode);

  const indicator = useMemo(() => computeCompanyIndicators(tradeCode, prices), [tradeCode]);

  const compAnnouncements = announcements
    .filter(a => a.tradeCode === tradeCode)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);

  const [inWatchlist, setInWatchlist] = useState(() => {
    try {
      const wl = JSON.parse(localStorage.getItem('sg_watchlist') || '[]');
      return wl.includes(tradeCode);
    } catch { return false; }
  });

  function toggleWatchlist() {
    try {
      const wl = JSON.parse(localStorage.getItem('sg_watchlist') || '[]');
      const next = inWatchlist ? wl.filter(t => t !== tradeCode) : [...wl, tradeCode];
      localStorage.setItem('sg_watchlist', JSON.stringify(next));
      setInWatchlist(!inWatchlist);
    } catch {}
  }

  if (!company) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-slate-500">Company "{tradeCode}" not found.</p>
        <button onClick={() => navigate('/companies')} className="mt-4 text-blue-600 hover:underline">← Back to Companies</button>
      </div>
    );
  }

  if (!indicator) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-slate-500">No price data available for {tradeCode}.</p>
      </div>
    );
  }

  const isUp = indicator.dailyChangePct >= 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Back */}
      <button onClick={() => navigate('/companies')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors">
        <ArrowLeft size={16} />
        Back to Companies
      </button>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl font-black text-slate-900">{company.tradeCode}</h1>
              <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium">{company.sector}</span>
              <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium">Category {company.category}</span>
            </div>
            <p className="text-slate-500 mt-1">{company.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleWatchlist}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${
                inWatchlist
                  ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {inWatchlist ? <Star size={15} className="fill-amber-500 text-amber-500" /> : <StarOff size={15} />}
              {inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-4 mt-4">
          <div>
            <div className="text-4xl font-black text-slate-900">{formatPrice(indicator.latestPrice)}</div>
            <div className={`flex items-center gap-1.5 text-base font-semibold mt-1 ${isUp ? 'text-emerald-600' : 'text-red-600'}`}>
              {isUp ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
              {formatChange(indicator.dailyChangePct)} today
            </div>
          </div>
          <div className="flex gap-3 text-sm text-slate-500 pb-1">
            <div>Vol: <span className="font-medium text-slate-700">{formatVolume(indicator.volume)}</span></div>
            <div>Prev: <span className="font-medium text-slate-700">{formatPrice(indicator.previousClose)}</span></div>
          </div>
        </div>
      </div>

      {/* Risk panel */}
      <div className={`rounded-2xl border p-6 ${RISK_BG[indicator.level]}`}>
        <div className="flex flex-wrap gap-6 items-start">
          <div className="flex-shrink-0">
            <RiskGauge score={indicator.riskScore} level={indicator.level} />
          </div>
          <div className="flex-1 min-w-48">
            <div className="flex items-center gap-2 mb-2">
              <h2 className={`text-lg font-bold ${RISK_TITLE[indicator.level]}`}>Risk Assessment</h2>
              <RiskBadge level={indicator.level} size="lg" />
            </div>
            <p className="text-slate-700 text-sm leading-relaxed mb-4">{indicator.explanation}</p>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div className="bg-white/60 rounded-xl p-3">
                <div className="text-xs text-slate-500 mb-0.5">Price Score</div>
                <div className="font-bold text-slate-800">{indicator.pScore}</div>
              </div>
              <div className="bg-white/60 rounded-xl p-3">
                <div className="text-xs text-slate-500 mb-0.5">Volume Score</div>
                <div className="font-bold text-slate-800">{indicator.vScore}</div>
              </div>
              <div className="bg-white/60 rounded-xl p-3">
                <div className="text-xs text-slate-500 mb-0.5">Volatility Score</div>
                <div className="font-bold text-slate-800">{indicator.vtScore}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-800 mb-4">Price History</h3>
          <PriceChart prices={prices} />
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-800 mb-4">Volume (30 Days)</h3>
          <VolumeChart prices={prices} />
        </div>
      </div>

      {/* Indicators grid */}
      <div>
        <h3 className="font-bold text-slate-800 mb-3">Performance Indicators</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <IndicatorCard
            label="7-Day Return"
            value={indicator.ret7d != null ? formatChange(indicator.ret7d) : '—'}
            sub="vs 7 days ago"
            highlight={Math.abs(indicator.ret7d ?? 0) > 10}
          />
          <IndicatorCard
            label="30-Day Return"
            value={indicator.ret30d != null ? formatChange(indicator.ret30d) : '—'}
            sub="vs 30 days ago"
            highlight={Math.abs(indicator.ret30d ?? 0) > 20}
          />
          <IndicatorCard
            label="Volume Ratio"
            value={`${formatNumber(indicator.volRatio, 2)}x`}
            sub="vs 30-day average"
            highlight={indicator.volRatio > 2.5}
          />
          <IndicatorCard
            label="RSI-14"
            value={indicator.rsi != null ? formatNumber(indicator.rsi, 1) : '—'}
            sub={indicator.rsi > 70 ? 'Overbought' : indicator.rsi < 30 ? 'Oversold' : 'Neutral'}
            highlight={indicator.rsi != null && (indicator.rsi > 70 || indicator.rsi < 30)}
          />
        </div>
      </div>

      {/* SMA/EMA */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        <h3 className="font-bold text-slate-800 mb-4">Moving Averages</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Current Price', val: indicator.latestPrice, compare: null },
            { label: 'SMA-7',         val: indicator.sma7 },
            { label: 'SMA-30',        val: indicator.sma30 },
            { label: 'EMA-20',        val: indicator.ema20 },
          ].map(({ label, val }) => {
            const diff = val ? ((indicator.latestPrice - val) / val) * 100 : null;
            return (
              <div key={label} className="rounded-xl border border-slate-100 p-3">
                <div className="text-xs text-slate-500 mb-1">{label}</div>
                <div className="font-bold text-slate-900">{val ? formatPrice(val) : '—'}</div>
                {diff != null && (
                  <div className={`text-xs mt-0.5 ${diff >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                    Price is {diff >= 0 ? '+' : ''}{diff.toFixed(2)}% vs this MA
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Announcements */}
      {compAnnouncements.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <h3 className="font-bold text-slate-800 mb-4">Recent Announcements</h3>
          <div className="space-y-4">
            {compAnnouncements.map(a => (
              <div key={a.id} className="border-l-4 border-blue-200 pl-4">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-xs text-slate-400">{formatDate(a.date)}</span>
                  <AnnouncementTypeBadge type={a.type} />
                </div>
                <div className="font-semibold text-slate-800 text-sm">{a.title}</div>
                <p className="text-xs text-slate-500 mt-1">{a.summary}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <Disclaimer />
    </div>
  );
}
