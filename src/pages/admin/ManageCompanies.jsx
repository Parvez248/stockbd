import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';
import { companies as initialCompanies } from '../../data/companies';

export default function ManageCompanies() {
  const [list, setList]   = useState(initialCompanies);
  const [modal, setModal] = useState(null); // null | 'add' | {edit: company}
  const [toast, setToast] = useState('');
  const [form, setForm]   = useState({ tradeCode: '', name: '', sector: '', category: 'A' });

  function showToast(msg) { setToast(msg); setTimeout(() => setToast(''), 2500); }

  function openAdd() {
    setForm({ tradeCode: '', name: '', sector: '', category: 'A' });
    setModal('add');
  }

  function openEdit(c) {
    setForm({ tradeCode: c.tradeCode, name: c.name, sector: c.sector, category: c.category });
    setModal({ edit: c });
  }

  function save() {
    if (!form.tradeCode || !form.name) return;
    if (modal === 'add') {
      setList(prev => [...prev, { ...form, id: Date.now(), isActive: true }]);
      showToast('Company added (mock)');
    } else {
      setList(prev => prev.map(c => c.id === modal.edit.id ? { ...c, ...form } : c));
      showToast('Company updated (mock)');
    }
    setModal(null);
  }

  function remove(id) {
    setList(prev => prev.filter(c => c.id !== id));
    showToast('Company removed (mock)');
  }

  return (
    <div className="flex-1 p-6 space-y-4 relative">
      {toast && (
        <div className="fixed top-4 right-4 bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm shadow-lg z-50 flex items-center gap-2">
          <Check size={16} /> {toast}
        </div>
      )}

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">Manage Companies</h1>
        <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors">
          <Plus size={16} /> Add Company
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-100">
            <tr className="text-xs text-slate-400 uppercase tracking-wider">
              <th className="text-left px-4 py-3 font-medium">Code</th>
              <th className="text-left px-4 py-3 font-medium">Name</th>
              <th className="text-left px-4 py-3 font-medium">Sector</th>
              <th className="text-left px-4 py-3 font-medium">Cat</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {list.map(c => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td className="px-4 py-2.5 font-semibold text-slate-900">{c.tradeCode}</td>
                <td className="px-4 py-2.5 text-slate-600">{c.name}</td>
                <td className="px-4 py-2.5 text-slate-500">{c.sector}</td>
                <td className="px-4 py-2.5 text-slate-500">{c.category}</td>
                <td className="px-4 py-2.5 text-right">
                  <div className="flex gap-2 justify-end">
                    <button onClick={() => openEdit(c)} className="text-slate-400 hover:text-blue-600 transition-colors"><Pencil size={14} /></button>
                    <button onClick={() => remove(c.id)} className="text-slate-400 hover:text-red-600 transition-colors"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 w-full max-w-md shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-900">{modal === 'add' ? 'Add Company' : 'Edit Company'}</h2>
              <button onClick={() => setModal(null)}><X size={18} className="text-slate-400" /></button>
            </div>
            <div className="space-y-3">
              {[['tradeCode','Trade Code'],['name','Company Name'],['sector','Sector']].map(([f, l]) => (
                <div key={f}>
                  <label className="block text-xs font-medium text-slate-600 mb-1">{l}</label>
                  <input
                    value={form[f]}
                    onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Category</label>
                <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>A</option><option>B</option><option>N</option><option>Z</option>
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
