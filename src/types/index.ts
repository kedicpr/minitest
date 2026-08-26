// Базовые типы приложения

export type Side = 'buy' | 'sell';
export type Tab = 'orderbook' | 'overview' | 'history' | 'analytics';

export interface OrderBookRow {
  price: number;
  volume: number;
  total: number; // накопительный объём для визуализации глубины
}

export interface Trade {
  id: string;
  price: number;
  volume: number;
  side: Side;
  time: number; // timestamp
}

export interface Coupon {
  date: string;      // ISO-строка
  amount: number;    // BYN
  paid?: boolean;
}

export interface BondInfo {
  ticker: string;
  fullName: string;
  nominal: number;
  maturity: string;
  couponFrequency: 'quarterly' | 'semiannual' | 'annual';
  coupons: Coupon[];
}

export interface MarketSnapshot {
  lastPrice: number;
  change: number;       // в BYN
  changePercent: number;
  bid: { from: number; to: number; avgVolume: number };
  ask: { from: number; to: number; avgVolume: number };
  dayHigh: number;
  dayLow: number;
  volume: number;
}