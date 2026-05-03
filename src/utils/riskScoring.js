import { dailyChange, volumeRatio, volatilityZScore, sma, ema, rsi, nDayReturn } from './analytics';

export function priceScore(dailyChangePct) {
  const abs = Math.abs(dailyChangePct);
  if (abs < 2) return 10;
  if (abs < 5) return 30;
  if (abs < 8) return 60;
  return 85;
}

export function volumeScore(ratio) {
  if (ratio < 1.5) return 10;
  if (ratio < 2.5) return 35;
  if (ratio < 5)   return 65;
  return 90;
}

export function volatilityScore(zScore) {
  if (zScore < 1) return 10;
  if (zScore < 2) return 35;
  if (zScore < 3) return 65;
  return 90;
}

export function finalRiskScore({ price, volume, volatility, rumor = 0, announcement = 0 }) {
  return (
    0.30 * price +
    0.25 * volume +
    0.20 * volatility +
    0.15 * rumor +
    0.10 * announcement
  );
}

export function alertLevel(score) {
  if (score <= 30) return 'LOW';
  if (score <= 60) return 'WATCH';
  if (score <= 80) return 'HIGH';
  return 'EXTREME';
}

export function explainAlert({ tradeCode, dailyChangePct, volRatio, level }) {
  const direction = dailyChangePct >= 0 ? 'increased' : 'decreased';
  const levelLabel = level === 'HIGH' ? 'High Risk Watch'
    : level === 'EXTREME' ? 'Extreme Watch'
    : level === 'WATCH' ? 'Watch'
    : 'Low Risk';
  return `Today ${tradeCode} ${direction} by ${Math.abs(dailyChangePct).toFixed(2)}% with ${volRatio.toFixed(1)}x higher volume than its 30-day average. This movement is marked as ${levelLabel}.`;
}

export function computeCompanyIndicators(tradeCode, prices) {
  if (!prices || prices.length < 2) return null;

  const sorted = [...prices].sort((a, b) => a.date.localeCompare(b.date));
  const closes = sorted.map(p => p.close);
  const volumes = sorted.map(p => p.volume);
  const returns = closes.slice(1).map((c, i) => dailyChange(c, closes[i]));

  const today = sorted[sorted.length - 1];
  const yesterday = sorted[sorted.length - 2];

  const todayChangePct = dailyChange(today.close, yesterday.close);
  const last30Volumes = volumes.slice(-31, -1);
  const volRatio = volumeRatio(today.volume, last30Volumes);
  const last30Returns = returns.slice(-30);
  const zScore = volatilityZScore(todayChangePct, last30Returns);

  const pScore = priceScore(todayChangePct);
  const vScore = volumeScore(volRatio);
  const vtScore = volatilityScore(zScore);
  const riskScore = Math.round(finalRiskScore({ price: pScore, volume: vScore, volatility: vtScore }));
  const level = alertLevel(riskScore);

  const sma7  = sma(closes, 7);
  const sma30 = sma(closes, 30);
  const ema20 = ema(closes, 20);
  const rsiVal = rsi(closes, 14);

  const ret7d  = closes.length >= 8  ? nDayReturn(today.close, closes[closes.length - 8])  : null;
  const ret30d = closes.length >= 31 ? nDayReturn(today.close, closes[closes.length - 31]) : null;

  return {
    tradeCode,
    latestPrice: today.close,
    previousClose: yesterday.close,
    dailyChangePct: todayChangePct,
    volume: today.volume,
    volRatio,
    zScore,
    pScore,
    vScore,
    vtScore,
    riskScore,
    level,
    sma7,
    sma30,
    ema20,
    rsi: rsiVal,
    ret7d,
    ret30d,
    date: today.date,
    explanation: explainAlert({ tradeCode, dailyChangePct: todayChangePct, volRatio, level }),
  };
}
