import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-auto">
      <div className="bg-slate-900 text-slate-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-blue-600 p-1.5 rounded-lg">
                  <ShieldCheck size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">StockGuard BD</div>
                  <div className="text-xs text-slate-400">Prediction না, Protection.</div>
                </div>
              </div>
              <p className="text-sm text-slate-400">
                AI-Based Abnormal Trading Pattern, Rumor Detection and Investor Risk Alert System for Bangladesh Stock Market.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/companies" className="hover:text-white transition-colors">Company List</Link></li>
                <li><Link to="/dashboard" className="hover:text-white transition-colors">Risk Dashboard</Link></li>
                <li><Link to="/rumor-checker" className="hover:text-white transition-colors">Rumor Checker</Link></li>
                <li><Link to="/education" className="hover:text-white transition-colors">Education</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3 text-sm">About</h4>
              <p className="text-sm text-slate-400">
                Academic project for DSE market risk awareness. Developed for research and educational purposes.
              </p>
              <p className="text-xs text-slate-500 mt-2">© 2026 StockGuard BD</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-amber-50 border-t border-amber-200 text-amber-900 text-sm py-3 text-center px-4">
        <AlertTriangle size={14} className="inline mr-1.5 mb-0.5" />
        This system is developed for academic, educational and risk-awareness purposes only. It does not provide financial advice, buy/sell recommendations, or guarantee market outcomes.
      </div>
    </footer>
  );
}
