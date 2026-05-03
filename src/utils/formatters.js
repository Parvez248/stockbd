export function formatPrice(val) {
  if (val == null) return '—';
  return '৳' + Number(val).toLocaleString('en-BD', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatChange(val) {
  if (val == null) return '—';
  const sign = val >= 0 ? '+' : '';
  return `${sign}${val.toFixed(2)}%`;
}

export function formatVolume(val) {
  if (val == null) return '—';
  if (val >= 1_000_000) return (val / 1_000_000).toFixed(2) + 'M';
  if (val >= 1_000)     return (val / 1_000).toFixed(1) + 'K';
  return String(val);
}

export function formatNumber(val, decimals = 2) {
  if (val == null) return '—';
  return Number(val).toFixed(decimals);
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-BD', { year: 'numeric', month: 'short', day: 'numeric' });
}
