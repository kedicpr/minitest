import { useEffect, useRef } from 'react';
import { createChart, ColorType } from 'lightweight-charts';
import { useStore } from '@/store/useStore';

export const PriceChart = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const candles = useStore((s) => s.candles);

  useEffect(() => {
    if (!containerRef.current || candles.length === 0) return;

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: '#8a94a7',
      },
      grid: {
        vertLines: { color: '#2a3655' },
        horzLines: { color: '#2a3655' },
      },
      rightPriceScale: { borderColor: '#2a3655' },
      timeScale: { borderColor: '#2a3655', timeVisible: false },
      crosshair: { mode: 1 },
      width: containerRef.current.clientWidth,
      height: 320,
    });

    const series = chart.addCandlestickSeries({
      upColor: '#16c784',
      downColor: '#ea3943',
      borderUpColor: '#16c784',
      borderDownColor: '#ea3943',
      wickUpColor: '#16c784',
      wickDownColor: '#ea3943',
    });
    series.setData(candles as any);
    chart.timeScale().fitContent();

    // Ресайз
    const onResize = () => {
      if (containerRef.current) {
        chart.applyOptions({ width: containerRef.current.clientWidth });
      }
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      chart.remove();
    };
  }, [candles]);

  return <div ref={containerRef} className="w-full" />;
};