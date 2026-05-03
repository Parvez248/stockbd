import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { announcements as initialAnnouncements } from '../../data/announcements';
import { formatDate } from '../../utils/formatters';

const TYPES = ['Dividend', 'Rights Issue', 'EGM', 'Price Sensitive', 'Earnings', 'Suspension', 'Other'];

export default function ManageAnnouncements() {
  const [list, setList]   = useState(initialAnnouncements);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState('');
  const blank = { tradeCode: '', date: '', type: 'Dividend', title: '', summary: '' };
  const [form, setForm]   = useState(blank);

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 2500); }

  function save() {
    if (!form.title || !form.tradeCode) return;
    if (modal === 'add') {
      setList(prev => [{ ...form, id: Date.now(), companyId: 0, body: form.summary }, ...prev]);
      showToast('Announcement added (mock)');
    } else {
      setList(prev => prev.map(a => a.id === modal.edit.id ? { ...a, ...form } : a));
      showToast('Announcement updated (mock)');
    }
    setModal(null);
  }

  const typeBadge = (type) => {
    const map = { Dividend: 'bg-emerald-100 text-emerald-700', 'Rights Issue': 'bg-blue-100 text-blue-700', EGM: 'bg-purple-100 text-purple-700', 'Price Sensitive': 'bg-red-100 text-red-700', Earnings: 'bg-amber-100 text-amber-700', Suspension: 'bg-slate-100 text-slate-700' };
    return <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${map[type] || 'bg-slate-100 text-slate-600'}`}>{type}</span>;
  };

  return (
    <div className="flex-1 p-6 space-y-4 relative">
      {toast && (
        <div className="fixed top-4 right-4 bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm shadow-lg z-50 flex items-center gap-2">
          <Check size={16} /> {toast}
        </div>
      )}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">Manage Announcements</h1>
        <button onClick={() => { setForm(blank); setModal('add'); }} className="flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors">
          <Plus size={16} /> Add Announcement
        </button>
      </div>
      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
        {list.map(a => (
          <div key={a.id} className="flex items-start gap-4 px-5 py-4 hover:bg-slate-50">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="font-semibold text-slate-800 text-sm">{a.tradeCode}</span>
                {typeBadge(a.type)}
                <span className="text-xs text-slate-400">{formatDate(a.date)}</span>
              </div>
              <div className="text-sm text-slate-700">{a.title}</div>
              <div className="text-xs text-slate-400 mt-0.5 line-clamp-1">{a.summary}</div>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => { setForm({ tradeCode: a.tradeCode, date: a.date, type: a.type, title: a.title, summary: a.summary }); setModal({ edit: a }); }} className="text-slate-400 hover:text-blue-600"><Pencil size={14} /></button>
              <button onClick={() => { setList(p => p.filter(x => x.id !== a.id)); showToast('Deleted (mock)'); }} className="text-slate-400 hover:text-red-600"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
      {modal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 w-full max-w-md shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-900">{modal === 'add' ? 'Add Announcement' : 'Edit Announcement'}</h2>
              <button onClick={() => setModal(null)}><X size={18} className="text-slate-400" /></button>
            </div>
            <div className="space-y-3">
              {[['tradeCode','Trade Code'],['date','Date'],['title','Title'],['summary','Summary']].map(([f, l]) => (
                <div key={f}>
                  <label className="block text-xs font-medium text-slate-600 mb-1">{l}</label>
                  <input value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                    type={f === 'date' ? 'date' : 'text'}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Type</label>
                <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {TYPES.map(t => <option key={t}>{t}</option>)}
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
