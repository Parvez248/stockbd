export default function IndicatorCard({ label, value, sub, highlight }) {
  return (
    <div className={`rounded-2xl border p-4 ${highlight ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-200'}`}>
      <div className="text-xs text-slate-500 mb-1">{label}</div>
      <div className={`text-xl font-bold ${highlight ? 'text-amber-700' : 'text-slate-900'}`}>{value}</div>
      {sub && <div className="text-xs text-slate-400 mt-0.5">{sub}</div>}
    </div>
  );
}
