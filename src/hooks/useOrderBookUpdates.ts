import { useEffect, useRef } from 'react';
import { useStore } from '@/store/useStore';
import { generateOrderBook } from '@/mock/data';

// Имитация real-time обновления стакана каждые 2 сек
export const useOrderBookUpdates = () => {
  const lastPrice = useStore((s) => s.snapshot?.lastPrice ?? 210);
  const setOrderBook = useStore((s) => s.setOrderBook);
  const tab = useStore((s) => s.tab);
  const lastPriceRef = useRef(lastPrice);
  lastPriceRef.current = lastPrice;

  useEffect(() => {
    const id = setInterval(() => {
      // Пересчитываем стакан с небольшим шумом вокруг текущей цены
      const { bids, asks } = generateOrderBook(lastPriceRef.current);
      setOrderBook(bids, asks);
    }, 2000);
    return () => clearInterval(id);
  }, [setOrderBook, tab]);
};