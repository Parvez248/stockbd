import { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const RANGES = [
  { label: '7D',  days: 7  },
  { label: '30D', days: 30 },
  { label: '90D', days: 90 },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-lg text-xs">
      <div className="font-semibold text-slate-700 mb-1">{label}</div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-slate-600">
        <span>Open</span>  <span className="font-medium">৳{d.open?.toFixed(2)}</span>
        <span>High</span>  <span className="font-medium text-emerald-600">৳{d.high?.toFixed(2)}</span>
        <span>Low</span>   <span className="font-medium text-red-600">৳{d.low?.toFixed(2)}</span>
        <span>Close</span> <span className="font-medium text-blue-600">৳{d.close?.toFixed(2)}</span>
      </div>
    </div>
  );
}

export default function PriceChart({ prices }) {
  const [range, setRange] = useState(30);

  const data = useMemo(() => {
    if (!prices) return [];
    const sorted = [...prices].sort((a, b) => a.date.localeCompare(b.date));
    return sorted.slice(-range).map(p => ({
      ...p,
      date: new Date(p.date).toLocaleDateString('en-BD', { month: 'short', day: 'numeric' }),
    }));
  }, [prices, range]);

  const sma30Line = useMemo(() => {
    const closes = data.map(d => d.close);
    return data.map((d, i) => {
      if (i < 29) return { ...d, sma: null };
      const avg = closes.slice(i - 29, i + 1).reduce((a, b) => a + b, 0) / 30;
      return { ...d, sma: +avg.toFixed(2) };
    });
  }, [data]);

  const minClose = Math.min(...data.map(d => d.close));
  const maxClose = Math.max(...data.map(d => d.close));
  const pad = (maxClose - minClose) * 0.05;

  return (
    <div>
      <div className="flex gap-1 mb-3 justify-end">
        {RANGES.map(r => (
          <button
            key={r.days}
            onClick={() => setRange(r.days)}
            className={`px-3 py-1 text-xs font-medium rounded-lg transition-all duration-200 ${
              range === r.days
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={range === 30 ? sma30Line : data} margin={{ top: 5, right: 10, left: 5, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={[minClose - pad, maxClose + pad]}
            tick={{ fontSize: 11, fill: '#94a3b8' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={v => '৳' + v.toFixed(0)}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="close"
            stroke="#2563eb"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#2563eb' }}
          />
          {range === 30 && (
            <Line
              type="monotone"
              dataKey="sma"
              stroke="#f59e0b"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={false}
              name="SMA-30"
            />
          )}
        </LineChart>
      </ResponsiveContainer>
      {range === 30 && (
        <div className="flex gap-4 mt-1 text-xs text-slate-500 justify-center">
          <span className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-blue-600 inline-block" />Price</span>
          <span className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-amber-500 inline-block border-dashed" />SMA-30</span>
        </div>
      )}
    </div>
  );
}
