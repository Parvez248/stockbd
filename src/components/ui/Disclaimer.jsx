import { AlertTriangle } from 'lucide-react';

export default function Disclaimer() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-900 text-sm flex gap-3">
      <AlertTriangle size={16} className="shrink-0 mt-0.5" />
      <p>
        <strong>Academic Project Disclaimer:</strong> This system is developed for academic, educational and risk-awareness purposes only.
        It does not provide financial advice, buy/sell recommendations, or guarantee market outcomes.
        Always consult a licensed financial advisor before making investment decisions.
      </p>
    </div>
  );
}
