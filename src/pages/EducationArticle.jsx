import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { educationContent } from '../data/educationContent';

const CAT_COLORS = {
  Basics:        'bg-blue-100 text-blue-700',
  Indicators:    'bg-emerald-100 text-emerald-700',
  Technical:     'bg-purple-100 text-purple-700',
  'Market Rules':'bg-amber-100 text-amber-700',
  Protection:    'bg-red-100 text-red-700',
  Strategy:      'bg-orange-100 text-orange-700',
  Tips:          'bg-pink-100 text-pink-700',
};

function renderContent(content) {
  return content.split('\n').map((line, i) => {
    if (!line.trim()) return <div key={i} className="h-3" />;
    if (line.startsWith('**') && line.endsWith('**')) {
      return <h3 key={i} className="font-bold text-slate-900 text-base mt-4 mb-1">{line.slice(2, -2)}</h3>;
    }
    if (line.match(/^\d+\./)) {
      return <p key={i} className="text-slate-700 leading-relaxed pl-2">{line}</p>;
    }
    if (line.startsWith('- ') || line.startsWith('• ')) {
      return (
        <p key={i} className="flex gap-2 text-slate-700 leading-relaxed">
          <span className="text-blue-500 shrink-0">•</span>
          {line.slice(2)}
        </p>
      );
    }
    // inline bold
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className="text-slate-700 leading-relaxed">
        {parts.map((p, j) =>
          p.startsWith('**') && p.endsWith('**')
            ? <strong key={j}>{p.slice(2, -2)}</strong>
            : p
        )}
      </p>
    );
  });
}

export default function EducationArticle() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const article  = educationContent.find(a => a.slug === slug);

  const idx    = educationContent.findIndex(a => a.slug === slug);
  const prev   = educationContent[idx - 1];
  const next   = educationContent[idx + 1];

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-slate-500">Article not found.</p>
        <Link to="/education" className="text-blue-600 hover:underline mt-4 inline-block">← Back to Education</Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <button onClick={() => navigate('/education')} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors mb-6">
        <ArrowLeft size={16} />
        Back to Education
      </button>

      <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
        <div className="mb-4">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CAT_COLORS[article.category] || 'bg-slate-100 text-slate-600'}`}>
            {article.category}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6 tracking-tight">{article.title}</h1>
        <div className="prose prose-slate max-w-none space-y-1.5 text-base">
          {renderContent(article.content)}
        </div>
      </article>

      {/* Prev/Next */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        {prev ? (
          <Link to={`/education/${prev.slug}`} className="bg-white rounded-2xl border border-slate-200 p-4 hover:border-blue-300 transition-colors">
            <div className="text-xs text-slate-400 mb-1">← Previous</div>
            <div className="text-sm font-medium text-slate-800">{prev.title}</div>
          </Link>
        ) : <div />}
        {next && (
          <Link to={`/education/${next.slug}`} className="bg-white rounded-2xl border border-slate-200 p-4 hover:border-blue-300 transition-colors text-right">
            <div className="text-xs text-slate-400 mb-1">Next →</div>
            <div className="text-sm font-medium text-slate-800">{next.title}</div>
          </Link>
        )}
      </div>
    </div>
  );
}
