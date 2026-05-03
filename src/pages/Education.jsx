import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search } from 'lucide-react';
import { educationContent } from '../data/educationContent';

const CATEGORIES = ['All', ...Array.from(new Set(educationContent.map(a => a.category)))];

const CAT_COLORS = {
  Basics:        'bg-blue-100 text-blue-700',
  Indicators:    'bg-emerald-100 text-emerald-700',
  Technical:     'bg-purple-100 text-purple-700',
  'Market Rules':'bg-amber-100 text-amber-700',
  Protection:    'bg-red-100 text-red-700',
  Strategy:      'bg-orange-100 text-orange-700',
  Tips:          'bg-pink-100 text-pink-700',
};

export default function Education() {
  const [search, setSearch] = useState('');
  const [cat, setCat]       = useState('All');

  const filtered = educationContent.filter(a => {
    const q = search.toLowerCase();
    const matchSearch = !q || a.title.toLowerCase().includes(q) || a.preview.toLowerCase().includes(q);
    const matchCat = cat === 'All' || a.category === cat;
    return matchSearch && matchCat;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">বিনিয়োগ শিক্ষা</h1>
        <p className="text-slate-500 text-sm mt-1">শেয়ার বাজারের মৌলিক বিষয়গুলো বাংলায় শিখুন</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-6 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {CATEGORIES.map(c => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1 text-xs font-medium rounded-lg transition-all duration-200 ${
                cat === c ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <BookOpen size={40} className="mx-auto mb-3 opacity-40" />
          <p>No articles found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(article => (
            <Link
              key={article.id}
              to={`/education/${article.slug}`}
              className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-md transition-all duration-200 group"
            >
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CAT_COLORS[article.category] || 'bg-slate-100 text-slate-600'}`}>
                  {article.category}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                {article.title}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                {article.preview}
              </p>
              <div className="mt-3 text-xs text-blue-600 font-medium">পড়ুন →</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
