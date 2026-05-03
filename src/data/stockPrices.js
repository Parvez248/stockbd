// Seeded pseudo-random for deterministic data
function seededRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

// Force high risk for these companies (last day has big spike)
const FORCE_HIGH_RISK = ['BEXIMCO', 'BSRMSTEEL', 'IFIC', 'KOHINOOR', 'ROBI'];

function generatePriceHistory(tradeCode, basePrice, days = 90) {
  const prices = [];
  let price = basePrice;
  const today = new Date('2026-05-03');
  const rng = seededRandom(tradeCode.split('').reduce((a, c) => a + c.charCodeAt(0), 0));
  const forceRisk = FORCE_HIGH_RISK.includes(tradeCode);

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    const isLastDay = i === 0;
    const isSpike = isLastDay && forceRisk ? true : rng() < 0.05;

    let change;
    if (isLastDay && forceRisk) {
      change = 0.07 + rng() * 0.05; // +7% to +12%
    } else if (isSpike) {
      change = rng() * 0.16 - 0.04;
    } else {
      change = rng() * 0.06 - 0.03;
    }

    const open = price;
    const close = price * (1 + change);
    const high = Math.max(open, close) * (1 + rng() * 0.015);
    const low  = Math.min(open, close) * (1 - rng() * 0.015);

    const baseVolume = 100000 + rng() * 500000;
    const volMultiplier = (isLastDay && forceRisk) ? (3.5 + rng() * 2) : isSpike ? (2 + rng() * 2) : 1;
    const volume = Math.floor(baseVolume * volMultiplier);

    prices.push({
      date: dateStr,
      tradeCode,
      open:   +open.toFixed(2),
      high:   +high.toFixed(2),
      low:    +low.toFixed(2),
      close:  +close.toFixed(2),
      volume,
      value:  +(volume * close).toFixed(2),
      trades: Math.floor(volume / 200),
    });

    price = close;
  }
  return prices;
}

const BASE_PRICES = {
  GP: 285, SQURPHARMA: 215, BRACBANK: 42, ROBI: 28, BEXIMCO: 145,
  BATBC: 480, WALTONHIL: 1250, RENATA: 1180, BEXPHARMA: 145, CITYBANK: 22,
  DUTCHBANGL: 65, IFIC: 14, LANKABAFIN: 32, OLYMPIC: 175, BERGERPBL: 1850,
  MARICO: 2400, SUMITPOWER: 38, TITASGAS: 42, UPGDCL: 195, KOHINOOR: 380,
  HEIDELBCEM: 250, LHBL: 75, BSRMSTEEL: 95, GPHISPAT: 38, EBL: 35,
  PRIMEBANK: 22, IBNSINA: 215, ACI: 235, BPML: 48, NAVANACNG: 45,
};

export const stockPrices = Object.entries(BASE_PRICES).flatMap(
  ([code, price]) => generatePriceHistory(code, price)
);

export const FORCE_HIGH_RISK_CODES = FORCE_HIGH_RISK;
