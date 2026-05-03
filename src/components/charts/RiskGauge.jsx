import { PieChart, Pie, Cell } from 'recharts';

const ZONES = [
  { value: 30,  color: '#10b981' }, // LOW
  { value: 30,  color: '#f59e0b' }, // WATCH
  { value: 20,  color: '#ea580c' }, // HIGH
  { value: 20,  color: '#dc2626' }, // EXTREME
];

function scoreToAngle(score) {
  return -180 + (score / 100) * 180;
}

export default function RiskGauge({ score = 0, level = 'LOW' }) {
  const needle = scoreToAngle(Math.min(100, Math.max(0, score)));

  const labelColor = level === 'EXTREME' ? '#dc2626'
    : level === 'HIGH'    ? '#ea580c'
    : level === 'WATCH'   ? '#f59e0b'
    : '#10b981';

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: 200, height: 110 }}>
        <PieChart width={200} height={110}>
          <Pie
            data={ZONES}
            cx={100}
            cy={100}
            startAngle={180}
            endAngle={0}
            innerRadius={60}
            outerRadius={90}
            paddingAngle={1}
            dataKey="value"
            stroke="none"
          >
            {ZONES.map((z, i) => <Cell key={i} fill={z.color} />)}
          </Pie>
        </PieChart>

        {/* Needle */}
        <svg
          className="absolute inset-0"
          width={200}
          height={110}
          style={{ overflow: 'visible' }}
        >
          <g transform={`translate(100, 100)`}>
            <line
              x1="0"
              y1="0"
              x2={`${Math.cos((needle * Math.PI) / 180) * 52}`}
              y2={`${Math.sin((needle * Math.PI) / 180) * 52}`}
              stroke="#1e293b"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle r="5" fill="#1e293b" />
          </g>
        </svg>

        {/* Score */}
        <div className="absolute bottom-0 left-0 right-0 text-center">
          <div className="text-2xl font-bold" style={{ color: labelColor }}>{score}</div>
          <div className="text-xs text-slate-500 -mt-0.5">/ 100</div>
        </div>
      </div>

      <div className="flex gap-3 mt-2 text-xs text-slate-500">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />Low</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />Watch</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500 inline-block" />High</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-600 inline-block" />Extreme</span>
      </div>
    </div>
  );
}
