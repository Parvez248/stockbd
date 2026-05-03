import { Link } from 'react-router-dom';
import { ShieldCheck, Search, BookOpen, BarChart2, AlertTriangle, TrendingUp, Users } from 'lucide-react';
import Disclaimer from '../components/ui/Disclaimer';

const features = [
  {
    icon: BarChart2,
    title: 'Abnormal Detection',
    desc: 'স্বয়ংক্রিয়ভাবে অস্বাভাবিক price movement ও volume spike সনাক্ত করে risk score তৈরি করে।',
    color: 'blue',
  },
  {
    icon: ShieldCheck,
    title: 'Rumor Checker',
    desc: 'সোশ্যাল মিডিয়ার সন্দেহজনক বার্তা বিশ্লেষণ করে গুজব ও হাইপ সনাক্ত করে।',
    color: 'emerald',
  },
  {
    icon: BookOpen,
    title: 'Investor Education',
    desc: 'বাংলায় পুঁজিবাজারের মৌলিক বিষয়, ঝুঁকি সচেতনতা ও বিনিয়োগ গাইড।',
    color: 'amber',
  },
];

const colorMap = {
  blue:    { bg: 'bg-blue-50',    icon: 'text-blue-600',    border: 'border-blue-100' },
  emerald: { bg: 'bg-emerald-50', icon: 'text-emerald-600', border: 'border-emerald-100' },
  amber:   { bg: 'bg-amber-50',   icon: 'text-amber-600',   border: 'border-amber-100' },
};

export default function Home() {
  return (
    <div className="flex-1">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-sm mb-6">
            <ShieldCheck size={14} />
            AI-Based Investor Protection Platform
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            StockGuard BD
          </h1>
          <p className="text-2xl font-medium text-blue-100 mb-3">Prediction না, Protection.</p>
          <p className="text-blue-200 max-w-2xl mx-auto mb-10 text-base leading-relaxed">
            AI-Based Abnormal Trading Pattern, Rumor Detection and Investor Risk Alert System for Bangladesh Stock Market.
            সাধারণ বিনিয়োগকারীদের সুরক্ষা ও সচেতনতার জন্য।
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/companies"
              className="flex items-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition-all duration-200 shadow-lg"
            >
              <Search size={18} />
              Check Stock Risk
            </Link>
            <Link
              to="/rumor-checker"
              className="flex items-center gap-2 bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-400 transition-all duration-200 border border-blue-400"
            >
              <ShieldCheck size={18} />
              Analyze Rumor
            </Link>
            <Link
              to="/education"
              className="flex items-center gap-2 bg-white/10 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/20 transition-all duration-200 border border-white/20"
            >
              <BookOpen size={18} />
              Learn Stock Market
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-slate-900 text-white py-4">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12 text-center">
            {[
              { val: '30', label: 'Companies Tracked' },
              { val: '90 Days', label: 'of Price Data' },
              { val: '5', label: 'Risk Indicators' },
              { val: 'Real-time', label: 'Risk Scoring' },
            ].map(s => (
              <div key={s.label}>
                <div className="text-xl font-bold text-blue-400">{s.val}</div>
                <div className="text-xs text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">কেন StockGuard BD?</h2>
            <p className="text-slate-500 mt-2">সাধারণ stock app price দেখায়। StockGuard BD বিনিয়োগকারীকে সতর্ক করে।</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map(f => {
              const c = colorMap[f.color];
              return (
                <div key={f.title} className={`bg-white rounded-2xl border ${c.border} p-6 shadow-sm`}>
                  <div className={`${c.bg} ${c.icon} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                    <f.icon size={22} />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">কীভাবে কাজ করে?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'ডেটা বিশ্লেষণ', desc: 'Price, Volume, Volatility তিনটি সূচক থেকে Risk Score নির্ণয়।' },
              { step: '02', title: 'Alert তৈরি', desc: 'Low / Watch / High / Extreme — চার স্তরের সতর্কতা।' },
              { step: '03', title: 'সচেতনতা', desc: 'Plain Bangla তে ব্যাখ্যা — বিনিয়োগকারী বুঝতে পারেন।' },
            ].map(s => (
              <div key={s.step} className="text-center">
                <div className="text-4xl font-black text-blue-100 mb-2">{s.step}</div>
                <h3 className="font-bold text-slate-800 mb-1">{s.title}</h3>
                <p className="text-sm text-slate-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 bg-slate-50 border-t border-slate-200">
        <div className="max-w-2xl mx-auto text-center">
          <Disclaimer />
          <div className="mt-8">
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-blue-700 transition-all duration-200"
            >
              <BarChart2 size={18} />
              Open Risk Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
