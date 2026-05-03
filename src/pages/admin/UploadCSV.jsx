import { useState, useRef } from 'react';
import { Upload, FileText, Check, AlertTriangle } from 'lucide-react';

const EXPECTED_COLUMNS = ['date', 'tradeCode', 'open', 'high', 'low', 'close', 'volume'];

export default function UploadCSV() {
  const [dragging, setDragging]   = useState(false);
  const [preview, setPreview]     = useState(null);
  const [fileName, setFileName]   = useState('');
  const [uploaded, setUploaded]   = useState(false);
  const [error, setError]         = useState('');
  const fileRef = useRef();

  function parseCSV(text) {
    const lines = text.trim().split('\n');
    if (lines.length < 2) return { headers: [], rows: [] };
    const headers = lines[0].split(',').map(h => h.trim());
    const rows = lines.slice(1, 11).map(line =>
      line.split(',').reduce((obj, val, i) => ({ ...obj, [headers[i]]: val.trim() }), {})
    );
    return { headers, rows };
  }

  function handleFile(file) {
    setError('');
    setUploaded(false);
    setPreview(null);
    if (!file) return;
    if (!file.name.endsWith('.csv')) { setError('Please upload a .csv file.'); return; }
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const { headers, rows } = parseCSV(e.target.result);
      setPreview({ headers, rows });
    };
    reader.readAsText(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  }

  function handleUpload() {
    setTimeout(() => setUploaded(true), 600);
  }

  return (
    <div className="flex-1 p-6 space-y-6">
      <h1 className="text-xl font-bold text-slate-900">Upload Stock CSV</h1>

      {/* Format hint */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <div className="flex gap-2 mb-2">
          <FileText size={16} className="text-blue-600 shrink-0 mt-0.5" />
          <span className="text-sm font-semibold text-blue-700">Expected CSV Format</span>
        </div>
        <div className="overflow-x-auto">
          <table className="text-xs text-blue-700 border-collapse">
            <thead>
              <tr>{EXPECTED_COLUMNS.map(c => <th key={c} className="border border-blue-200 px-3 py-1 bg-blue-100">{c}</th>)}</tr>
            </thead>
            <tbody>
              <tr>{['2026-05-03','GP','283.5','286.0','281.2','284.8','152000'].map((v,i) => <td key={i} className="border border-blue-200 px-3 py-1">{v}</td>)}</tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileRef.current.click()}
        className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-200 ${
          dragging ? 'border-blue-400 bg-blue-50' : 'border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50'
        }`}
      >
        <Upload size={36} className="mx-auto mb-3 text-slate-300" />
        <div className="text-sm font-medium text-slate-700">Drag & drop CSV file here</div>
        <div className="text-xs text-slate-400 mt-1">or click to browse</div>
        <input ref={fileRef} type="file" accept=".csv" className="hidden" onChange={e => handleFile(e.target.files[0])} />
      </div>

      {error && (
        <div className="flex gap-2 text-red-700 bg-red-50 border border-red-200 rounded-xl p-3 text-sm">
          <AlertTriangle size={16} className="shrink-0 mt-0.5" /> {error}
        </div>
      )}

      {/* Preview */}
      {preview && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm font-semibold text-slate-800">Preview: {fileName}</div>
            <span className="text-xs text-slate-400">Showing first 10 rows</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-slate-100">
                <tr>{preview.headers.map(h => <th key={h} className="text-left px-3 py-2 text-slate-400 font-medium uppercase tracking-wider">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {preview.rows.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    {preview.headers.map(h => <td key={h} className="px-3 py-2 text-slate-700">{row[h] ?? ''}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {uploaded ? (
            <div className="mt-4 flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-sm">
              <Check size={16} /> Upload successful! (Mock — data not persisted)
            </div>
          ) : (
            <button
              onClick={handleUpload}
              className="mt-4 bg-blue-600 text-white text-sm font-medium px-6 py-2.5 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Upload Data
            </button>
          )}
        </div>
      )}
    </div>
  );
}
