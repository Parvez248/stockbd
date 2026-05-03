export function dailyChange(todayClose, prevClose) {
  return ((todayClose - prevClose) / prevClose) * 100;
}

export function nDayReturn(todayClose, nDaysAgoClose) {
  return ((todayClose - nDaysAgoClose) / nDaysAgoClose) * 100;
}

export function sma(prices, period) {
  if (prices.length < period) return null;
  const slice = prices.slice(-period);
  return slice.reduce((a, b) => a + b, 0) / period;
}

export function ema(prices, period) {
  if (prices.length < period) return null;
  const k = 2 / (period + 1);
  let emaVal = sma(prices.slice(0, period), period);
  for (let i = period; i < prices.length; i++) {
    emaVal = prices[i] * k + emaVal * (1 - k);
  }
  return emaVal;
}

export function rsi(prices, period = 14) {
  if (prices.length < period + 1) return null;
  let gains = 0, losses = 0;
  for (let i = prices.length - period; i < prices.length; i++) {
    const diff = prices[i] - prices[i - 1];
    if (diff >= 0) gains += diff; else losses -= diff;
  }
  const avgGain = gains / period;
  const avgLoss = losses / period;
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}

export function volumeRatio(todayVolume, last30Volumes) {
  if (!last30Volumes.length) return 1;
  const avg = last30Volumes.reduce((a, b) => a + b, 0) / last30Volumes.length;
  return avg === 0 ? 1 : todayVolume / avg;
}

export function volatilityZScore(todayReturn, last30Returns) {
  if (!last30Returns.length) return 0;
  const avg = last30Returns.reduce((a, b) => a + b, 0) / last30Returns.length;
  const variance = last30Returns.reduce((sum, r) => sum + (r - avg) ** 2, 0) / last30Returns.length;
  const stdDev = Math.sqrt(variance);
  if (stdDev === 0) return 0;
  return Math.abs(todayReturn - avg) / stdDev;
}
