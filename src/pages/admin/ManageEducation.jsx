import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { educationContent as initial } from '../../data/educationContent';

const CAT_COLORS = {
  Basics: 'bg-blue-100 text-blue-700', Indicators: 'bg-emerald-100 text-emerald-700',
  Technical: 'bg-purple-100 text-purple-700', 'Market Rules': 'bg-amber-100 text-amber-700',
  Protection: 'bg-red-100 text-red-700', Strategy: 'bg-orange-100 text-orange-700', Tips: 'bg-pink-100 text-pink-700',
};

export default function ManageEducation() {
  const [list, setList] = useState(initial);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState('');
  const blank = { title: '', slug: '', category: 'Basics', preview: '' };
  const [form, setForm] = useState(blank);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 2500); }

  function save() {
    if (!form.title) return;
    if (modal === 'add') {
      setList(prev => [...prev, { ...form, id: Date.now(), content: form.preview }]);
      showToast('Article added (mock)');
    } else {
      setList(prev => prev.map(a => a.id === modal.edit.id ? { ...a, ...form } : a));
      showToast('Article updated (mock)');
    }
    setModal(null);
  }

  return (
    <div className="flex-1 p-6 space-y-4 relative">
      {toast && (
        <div className="fixed top-4 right-4 bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm shadow-lg z-50 flex items-center gap-2">
          <Check size={16} /> {toast}
        </div>
      )}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">Manage Education</h1>
        <button onClick={() => { setForm(blank); setModal('add'); }} className="flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors">
          <Plus size={16} /> Add Article
        </button>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
        {list.map(a => (
          <div key={a.id} className="flex items-center gap-4 px-5 py-4 hover:bg-slate-50">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                <span className="font-semibold text-slate-800 text-sm">{a.title}</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CAT_COLORS[a.category] || 'bg-slate-100 text-slate-600'}`}>{a.category}</span>
              </div>
              <div className="text-xs text-slate-400 line-clamp-1">{a.preview}</div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => { setForm({ title: a.title, slug: a.slug, category: a.category, preview: a.preview }); setModal({ edit: a }); }} className="text-slate-400 hover:text-blue-600"><Pencil size={14} /></button>
              <button onClick={() => { setList(p => p.filter(x => x.id !== a.id)); showToast('Deleted (mock)'); }} className="text-slate-400 hover:text-red-600"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
      {modal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 w-full max-w-md shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-900">{modal === 'add' ? 'Add Article' : 'Edit Article'}</h2>
              <button onClick={() => setModal(null)}><X size={18} className="text-slate-400" /></button>
            </div>
            <div className="space-y-3">
              {[['title','Title'],['slug','Slug (URL)'],['preview','Preview text']].map(([f,l]) => (
                <div key={f}>
                  <label className="block text-xs font-medium text-slate-600 mb-1">{l}</label>
                  <input value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
                <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {Object.keys(CAT_COLORS).map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={() => setModal(null)} className="flex-1 border border-slate-200 text-slate-600 py-2 rounded-xl text-sm hover:bg-slate-50">Cancel</button>
              <button onClick={save} className="flex-1 bg-blue-600 text-white py-2 rounded-xl text-sm font-medium hover:bg-blue-700">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
