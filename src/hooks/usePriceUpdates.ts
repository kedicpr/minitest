import { useEffect } from 'react';
import { useStore } from '@/store/useStore';

// Автообновление цены раз в 3 секунды ±0.5 BYN
export const usePriceUpdates = () => {
  const update = useStore((s) => s.updateLastPrice);
  const price = useStore((s) => s.snapshot?.lastPrice);

  useEffect(() => {
    if (price == null) return;
    const id = setInterval(() => {
      const delta = (Math.random() - 0.5) * 1; // ±0.5
      const next = +(useStore.getState().snapshot!.lastPrice + delta).toFixed(2);
      update(next);
    }, 3000);
    return () => clearInterval(id);
  }, [update, price]);
};