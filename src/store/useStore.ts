import { create } from 'zustand';
import type { BondInfo, MarketSnapshot, OrderBookRow, Tab, Trade } from '@/types';
import { api } from '@/mock/api';
import { playTradeSound } from '@/utils/sound';

interface State {
  tab: Tab;
  setTab: (t: Tab) => void;

  bond: BondInfo | null;
  snapshot: MarketSnapshot | null;
  bids: OrderBookRow[]; // Спрос (покупатели)
  asks: OrderBookRow[]; // Предложение (продавцы)
  trades: Trade[];
  candles: { time: string; open: number; high: number; low: number; close: number }[];

  loading: boolean;
  executing: boolean;

  init: () => Promise<void>;
  setOrderBook: (bids: OrderBookRow[], asks: OrderBookRow[]) => void;
  updateLastPrice: (price: number) => void;
  
  // Новая функция для обработки лимитных заявок с логикой сведения
  placeLimitOrder: (price: number, volume: number, side: 'buy' | 'sell') => void;
}

export const useStore = create<State>((set, get) => ({
  tab: 'orderbook',
  setTab: (t) => set({ tab: t }),

  bond: null,
  snapshot: null,
  bids: [],
  asks: [],
  trades: [],
  candles: [],

  loading: true,
  executing: false,

  init: async () => {
    set({ loading: true });
    const [bond, snapshot, ob, trades, candles] = await Promise.all([
      api.fetchBond(),
      api.fetchSnapshot(),
      api.fetchOrderBook(210),
      api.fetchTrades(),
      api.fetchCandles(),
    ]);
    set({
      bond, snapshot,
      bids: ob.bids, asks: ob.asks,
      trades, candles,
      loading: false,
    });
  },

  setOrderBook: (bids, asks) => set({ bids, asks }),

  updateLastPrice: (price) => {
    const s = get().snapshot;
    if (!s) return;
    const change = +(price - (s.lastPrice - s.change)).toFixed(2);
    set({
      snapshot: {
        ...s,
        lastPrice: price,
        change,
        changePercent: +((change / (price - change)) * 100).toFixed(2),
      },
    });
  },

  // Логика лимитной заявки (Matching Engine)
  placeLimitOrder: (price, volume, side) => {
    set({ executing: true });
    
    setTimeout(() => {
      const { bids, asks, trades } = get();
      
      let newBids = bids.map(b => ({...b}));
      let newAsks = asks.map(a => ({...a}));
      let newTrades = [...trades];
      
      let remainingVolume = volume;
      let executedVolume = 0;

      if (side === 'buy') {
        // ЛОГИКА ПОКУПКИ
        for (let i = 0; i < newAsks.length && remainingVolume > 0; i++) {
          const ask = newAsks[i];
          
          // ВАЖНО: Если цена продавца УЖЕ выше нашей цены покупки, стоп!
          // Мы не можем купить дороже, чем сами предложили.
          if (ask.price > price) break; 

          const dealVolume = Math.min(ask.volume, remainingVolume);
          
          newTrades.unshift({
            id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            price: ask.price,
            volume: dealVolume,
            side: 'buy',
            time: Date.now(),
          });

          ask.volume -= dealVolume;
          remainingVolume -= dealVolume;
          executedVolume += dealVolume;
        }
        
        newAsks = newAsks.filter(a => a.volume > 0);

        if (remainingVolume > 0) {
          const existingBidIndex = newBids.findIndex(b => b.price === price);
          if (existingBidIndex !== -1) {
            newBids[existingBidIndex].volume += remainingVolume;
          } else {
            newBids.push({ price, volume: remainingVolume, total: 0 });
          }
          newBids.sort((a, b) => b.price - a.price);
          let total = 0;
          newBids.forEach(b => { total += b.volume; b.total = total; });
        }

      } else {
        // ЛОГИКА ПРОДАЖИ
        for (let i = 0; i < newBids.length && remainingVolume > 0; i++) {
          const bid = newBids[i];
          
          // ВАЖНО: Если цена покупателя УЖЕ ниже нашей цены продажи, стоп!
          // Мы не можем продать дешевле, чем сами запросили.
          if (bid.price < price) break;

          const dealVolume = Math.min(bid.volume, remainingVolume);
          
          newTrades.unshift({
            id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            price: bid.price,
            volume: dealVolume,
            side: 'sell',
            time: Date.now(),
          });

          bid.volume -= dealVolume;
          remainingVolume -= dealVolume;
          executedVolume += dealVolume;
        }
        
        newBids = newBids.filter(b => b.volume > 0);

        if (remainingVolume > 0) {
          const existingAskIndex = newAsks.findIndex(a => a.price === price);
          if (existingAskIndex !== -1) {
            newAsks[existingAskIndex].volume += remainingVolume;
          } else {
            newAsks.push({ price, volume: remainingVolume, total: 0 });
          }
          newAsks.sort((a, b) => a.price - b.price);
          let total = 0;
          newAsks.forEach(a => { total += a.volume; a.total = total; });
        }
      }

      set({
        bids: newBids,
        asks: newAsks,
        trades: newTrades.slice(0, 100),
        executing: false,
      });

      if (executedVolume > 0) {
        const lastTradePrice = newTrades[0].price;
        get().updateLastPrice(lastTradePrice);
        playTradeSound();
      }

    }, 300); 
  },
}));