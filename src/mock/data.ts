import type { BondInfo, MarketSnapshot, OrderBookRow, Trade } from '@/types';

// Исходные данные облигации (из ТЗ)
export const BOND: BondInfo = {
  ticker: 'Айгенис Оп31',
  fullName: 'Облигация Айгенис Оп31',
  nominal: 200,
  maturity: '2027-12-31',
  couponFrequency: 'quarterly',
  coupons: [
    { date: '2026-10-07', amount: 9.33 },
    { date: '2027-01-07', amount: 9.33 },
    { date: '2027-04-07', amount: 9.02 },
    { date: '2027-07-07', amount: 5.88, paid: false },
  ],
};

// Генерация начального стакана
export const generateOrderBook = (midPrice: number): { bids: OrderBookRow[]; asks: OrderBookRow[] } => {
  // Спрос: 203–209 BYN
  const bids: OrderBookRow[] = [];
  let totalBid = 0;
  for (let i = 0; i < 7; i++) {
    const price = +(209 - i).toFixed(2);
    const volume = Math.floor(Math.random() * 600) + 100; // 100–700
    totalBid += volume;
    bids.push({ price, volume, total: totalBid });
  }

  // Предложение: 208.84–225.33 BYN
  const asks: OrderBookRow[] = [];
  let totalAsk = 0;
  for (let i = 0; i < 10; i++) {
    const price = +(208.84 + i * 1.83).toFixed(2);
    const volume = Math.floor(Math.random() * 1500) + 200;
    totalAsk += volume;
    asks.push({ price, volume, total: totalAsk });
  }

  return { bids, asks };
};

// Начальные сделки (7 сделок по 208.84)
export const initialTrades: Trade[] = Array.from({ length: 7 }, (_, i) => ({
  id: `t-${Date.now()}-${i}`,
  price: 208.84,
  volume: Math.floor(Math.random() * 18) + 1,
  side: (Math.random() > 0.5 ? 'buy' : 'sell') as 'buy' | 'sell',
  time: Date.now() - (7 - i) * 60_000,
}));

// Начальный снимок рынка
export const initialSnapshot: MarketSnapshot = {
  lastPrice: 210,
  change: 1.16,
  changePercent: 0.55,
  bid: { from: 203, to: 209, avgVolume: 413 },
  ask: { from: 208.84, to: 225.33, avgVolume: 971 },
  dayHigh: 212.5,
  dayLow: 207.1,
  volume: 1240,
};

// Генерация истории цен для графика (свечи)
export const generateCandles = () => {
  const candles: { time: string; open: number; high: number; low: number; close: number }[] = [];
  let price = 200;
  const now = new Date();
  for (let i = 60; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const open = price;
    const change = (Math.random() - 0.45) * 4;
    const close = +(open + change).toFixed(2);
    const high = +Math.max(open, close, open + Math.random() * 2).toFixed(2);
    const low = +Math.min(open, close, open - Math.random() * 2).toFixed(2);
    candles.push({
      time: d.toISOString().slice(0, 10),
      open, high, low, close,
    });
    price = close;
  }
  return candles;
};