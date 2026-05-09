export const HOLDINGS = [
  { ticker: 'VOO',  name: 'Vanguard S&P 500 ETF',     tier: 'core',   pct: 35, price: 678.04 },
  { ticker: 'QQQ',  name: 'Invesco Nasdaq-100 ETF',    tier: 'core',   pct: 20, price: 711.23 },
  { ticker: 'VGT',  name: 'Vanguard IT Sector ETF',    tier: 'growth', pct: 15, price: 112.44 },
  { ticker: 'VHT',  name: 'Vanguard Health Care ETF',  tier: 'growth', pct: 10, price: 268.98 },
  { ticker: 'NVDA', name: 'NVIDIA Corporation',         tier: 'spec',   pct: 5,  price: 215.16 },
];

export const WATCHLIST = [
  { ticker: 'MSFT', name: 'Microsoft',        price: 415.17, change: '+38% 1yr', thesis: 'Azure + Copilot monetization. Durable compounding over a decade.' },
  { ticker: 'BRK.B',name: 'Berkshire B',      price: 472.00, change: '+24% 1yr', thesis: 'Defensive capital allocator. Insurance float + equity portfolio.' },
  { ticker: 'AMZN', name: 'Amazon',           price: 228.00, change: '+52% 1yr', thesis: 'AWS + ads flywheel. Multi-decade margin expansion story.' },
  { ticker: 'COST', name: 'Costco',           price: 1010.00,change: '+31% 1yr', thesis: 'Membership model + pricing power. Recession-resilient compounder.' },
];

export const PRICE_DATE = 'May 8, 2026';

export function fmt(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function fmtShares(n) {
  return Number(n).toLocaleString('en-US', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
}

export function fmtK(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}
