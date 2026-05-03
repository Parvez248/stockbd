import { useState } from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle, Search, Info } from 'lucide-react';
import { classifyRumor } from '../utils/rumorClassifier';

const SAMPLES = [
  { label: 'Bangla Hype', text: 'এই share কাল double হবে, operator ঢুকেছে, last chance buy now! নিশ্চিত লাভ।' },
  { label: 'English Rumor', text: 'Insider news! Guaranteed profit. Buy now before upper lock. Don\'t miss out!' },
  { label: 'Neutral', text: 'Square Pharmaceuticals Q3 results show 15% revenue growth driven by export demand. EPS stands at 12.4 BDT.' },
  { label: 'Mixed Hype', text: 'ভাই কিনে রাখুন, বড় খবর আসছে। Operator dhukse confirmed. Kal double hobe inshaallah!' },
];

const RISK_COLORS = {
  'High-Risk Promotional Message': { bar: 'bg-red-500',    text: 'text-red-700',    bg: 'bg-red-50',    border: 'border-red-200' },
  'Misleading Claim':              { bar: 'bg-orange-500', text: 'text-orange-700', bg: 'bg-orange-50', border: 'border-orange-200' },
  'Rumor / Hype':                  { bar: 'bg-amber-500',  text: 'text-amber-700',  bg: 'bg-amber-50',  border: 'border-amber-200' },
  'Neutral Discussion':            { bar: 'bg-blue-400',   text: 'text-blue-700',   bg: 'bg-blue-50',   border: 'border-blue-200' },
  'Educational Content':           { bar: 'bg-emerald-500',text: 'text-emerald-700',bg: 'bg-emerald-50',border: 'border-emerald-200' },
};

export default function RumorChecker() {
  const [text, setText]     = useState('');
  const [result, setResult] = useState(null);

  function analyze() {
    if (!text.trim()) return;
    setResult(classifyRumor(text));
  }

  function useSample(sample) {
    setText(sample.text);
    setResult(null);
  }

  const rc = result ? (RISK_COLORS[result.predictedLabel] || RISK_COLORS['Neutral Discussion']) : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Rumor Checker</h1>
        <p className="text-slate-500 text-sm mt-1">সন্দেহজনক stock message বিশ্লেষণ করুন — Bangla ও English উভয়ই</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main checker */}
        <div className="lg:col-span-2 space-y-4">
          {/* Input */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Stock-related message paste করুন
            </label>
            <textarea
              value={text}
              onChange={e => { setText(e.target.value); setResult(null); }}
              rows={5}
              placeholder="এখানে কোনো সন্দেহজনক বার্তা, Telegram/WhatsApp message, বা stock tip paste করুন..."
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="text-xs text-slate-400 self-center">Try samples:</span>
              {SAMPLES.map(s => (
                <button
                  key={s.label}
                  onClick={() => useSample(s)}
                  className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  {s.label}
                </button>
              ))}
            </div>
            <button
              onClick={analyze}
              disabled={!text.trim()}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-2.5 rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
            >
              <Search size={16} />
              Analyze Message
            </button>
          </div>

          {/* Result */}
          {result && (
            <div className="space-y-4">
              {/* Score bar */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-slate-700">Risk Score</span>
                  <span className={`text-2xl font-black ${rc.text}`}>{result.riskScore}<span className="text-sm text-slate-400">/100</span></span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-3 rounded-full transition-all duration-700 ${rc.bar}`}
                    style={{ width: `${result.riskScore}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>Safe</span>
                  <span>Dangerous</span>
                </div>
              </div>

              {/* Label + Language */}
              <div className={`rounded-2xl border p-5 ${rc.bg} ${rc.border}`}>
                <div className="flex items-start gap-3">
                  {result.riskScore >= 45
                    ? <AlertTriangle size={20} className={rc.text + ' shrink-0 mt-0.5'} />
                    : <CheckCircle size={20} className={rc.text + ' shrink-0 mt-0.5'} />
                  }
                  <div>
                    <div className={`font-bold text-base ${rc.text}`}>{result.predictedLabel}</div>
                    <div className="text-xs text-slate-500 mt-0.5">Language: {result.language}</div>
                    <p className="text-sm text-slate-700 mt-2">{result.explanation}</p>
                  </div>
                </div>
              </div>

              {/* Keywords */}
              {result.matchedKeywords.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-200 p-5">
                  <h3 className="font-semibold text-slate-800 mb-3 text-sm">Detected Suspicious Indicators</h3>
                  <div className="space-y-2">
                    {result.matchedKeywords.map((k, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm">
                        <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                        <span className="font-medium text-slate-800">"{k.keyword}"</span>
                        <span className="text-xs bg-red-50 text-red-700 px-2 py-0.5 rounded-full">{k.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Advice */}
              <div className={`rounded-2xl border p-5 ${result.riskScore >= 45 ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
                <div className="flex gap-3">
                  <Info size={16} className={`shrink-0 mt-0.5 ${result.riskScore >= 45 ? 'text-amber-600' : 'text-emerald-600'}`} />
                  <p className={`text-sm ${result.riskScore >= 45 ? 'text-amber-900' : 'text-emerald-900'}`}>
                    {result.advice}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar info */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-800 mb-3">Rumor Checker কী?</h3>
            <ul className="space-y-3 text-sm text-slate-600">
              {[
                'সোশ্যাল মিডিয়ার সন্দেহজনক stock বার্তা সনাক্ত করে।',
                'Bangla, English ও Mixed ভাষায় বিশ্লেষণ করতে পারে।',
                'নিশ্চিত লাভ, Operator claim, Hype language সনাক্ত করে।',
                '০-১০০ Risk Score দেয় — উচ্চ স্কোর মানে বিপজ্জনক বার্তা।',
                'AI rule-based analysis — কোনো buy/sell advice নয়।',
              ].map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-blue-500 font-bold shrink-0">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-800 mb-3 text-sm">Risk Score Guide</h3>
            <div className="space-y-2">
              {[
                { range: '0–4',   label: 'Educational Content', color: 'bg-emerald-500' },
                { range: '5–19',  label: 'Neutral Discussion',   color: 'bg-blue-400' },
                { range: '20–44', label: 'Rumor / Hype',         color: 'bg-amber-500' },
                { range: '45–69', label: 'Misleading Claim',     color: 'bg-orange-500' },
                { range: '70+',   label: 'High-Risk Message',    color: 'bg-red-500' },
              ].map(r => (
                <div key={r.range} className="flex items-center gap-2 text-xs">
                  <span className={`w-2 h-2 rounded-full ${r.color} shrink-0`} />
                  <span className="text-slate-500 w-10">{r.range}</span>
                  <span className="text-slate-700">{r.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
