// Имитация backend с задержкой 300–500 мс
import { BOND, generateOrderBook, initialSnapshot, initialTrades, generateCandles } from './data';
import type { BondInfo, MarketSnapshot, OrderBookRow, Trade } from '@/types';

const delay = () => new Promise((r) => setTimeout(r, 300 + Math.random() * 200));

export const api = {
  async fetchBond(): Promise<BondInfo> {
    await delay();
    return BOND;
  },
  async fetchSnapshot(): Promise<MarketSnapshot> {
    await delay();
    return initialSnapshot;
  },
  async fetchOrderBook(midPrice: number): Promise<{ bids: OrderBookRow[]; asks: OrderBookRow[] }> {
    await delay();
    return generateOrderBook(midPrice);
  },
  async fetchTrades(): Promise<Trade[]> {
    await delay();
    return [...initialTrades];
  },
  async fetchCandles() {
    await delay();
    return generateCandles();
  },
  // Имитация исполнения заявки
  async executeOrder(price: number, volume: number, side: 'buy' | 'sell'): Promise<Trade> {
    await delay();
    return {
      id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      price,
      volume,
      side,
      time: Date.now(),
    };
  },
};