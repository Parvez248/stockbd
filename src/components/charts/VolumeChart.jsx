import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-lg text-xs">
      <div className="font-semibold text-slate-700 mb-1">{label}</div>
      <div className="text-slate-600">Volume: <span className="font-medium">{d.volume?.toLocaleString()}</span></div>
      <div className="text-slate-600">Ratio: <span className={`font-medium ${d.ratio > 2.5 ? 'text-amber-600' : 'text-slate-700'}`}>{d.ratio?.toFixed(2)}x</span></div>
    </div>
  );
}

export default function VolumeChart({ prices }) {
  const data = useMemo(() => {
    if (!prices) return [];
    const sorted = [...prices].sort((a, b) => a.date.localeCompare(b.date));
    const last30 = sorted.slice(-30);
    const avg30 = last30.slice(0, 29).reduce((s, p) => s + p.volume, 0) / 29;

    return last30.map(p => ({
      date: new Date(p.date).toLocaleDateString('en-BD', { month: 'short', day: 'numeric' }),
      volume: p.volume,
      ratio: avg30 > 0 ? +(p.volume / avg30).toFixed(2) : 1,
      avg: Math.round(avg30),
    }));
  }, [prices]);

  const avgVol = data[0]?.avg || 0;

  return (
    <div>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 5, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={v => v >= 1000000 ? (v / 1000000).toFixed(1) + 'M' : (v / 1000).toFixed(0) + 'K'}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={avgVol} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth={1.5} />
          <Bar dataKey="volume" radius={[2, 2, 0, 0]}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={entry.ratio > 2.5 ? '#f59e0b' : '#93c5fd'}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex gap-4 mt-1 text-xs text-slate-500 justify-center">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-blue-300 inline-block" />Normal</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-amber-400 inline-block" />High Volume (&gt;2.5x)</span>
        <span className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-amber-500 inline-block border-dashed" />30D Avg</span>
      </div>
    </div>
  );
}
