import { useMemo, useState } from 'react';
import { useStore } from '@/store/useStore';
import { formatMoney } from '@/utils/format';
import { calcYTM } from '@/utils/ytm';

export const TradeForm = () => {
  // Используем новую функцию placeLimitOrder из стора
  const { snapshot, bond, placeLimitOrder, executing } = useStore();
  
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  // Инициализируем цену текущей рыночной, если она есть
  const [price, setPrice] = useState<string>(String(snapshot?.lastPrice ?? 210));
  const [volume, setVolume] = useState<string>('10');

  const priceNum = parseFloat(price) || 0;
  const volumeNum = parseInt(volume) || 0;
  const total = priceNum * volumeNum;

  // Расчёт доходности (YTM) при вводе цены
  const ytm = useMemo(() => {
    if (!bond || priceNum <= 0) return null;
    return calcYTM({
      price: priceNum,
      nominal: bond.nominal,
      coupons: bond.coupons,
      maturity: bond.maturity,
    });
  }, [priceNum, bond]);

  const handleSubmit = () => {
    if (priceNum <= 0 || volumeNum <= 0) return;
    
    // Вызываем логику лимитной заявки
    placeLimitOrder(priceNum, volumeNum, side);
  };

  return (
    <div className="rounded-xl border border-border bg-panel p-4">
      <h2 className="mb-3 text-sm font-semibold">Лимитная заявка</h2>

      {/* Переключатель Купить / Продать */}
      <div className="mb-4 grid grid-cols-2 gap-2">
        <button
          onClick={() => setSide('buy')}
          className={`rounded-md py-2 text-sm font-semibold transition ${
            side === 'buy' ? 'bg-buy text-bg' : 'bg-panelLight text-muted hover:text-text'
          }`}
        >
          Купить
        </button>
        <button
          onClick={() => setSide('sell')}
          className={`rounded-md py-2 text-sm font-semibold transition ${
            side === 'sell' ? 'bg-sell text-bg' : 'bg-panelLight text-muted hover:text-text'
          }`}
        >
          Продать
        </button>
      </div>

      {/* Поле ввода цены */}
      <label className="mb-3 block">
        <span className="mb-1 block text-xs text-muted">Цена, BYN</span>
        <input
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm tabular-nums outline-none focus:border-buy"
        />
      </label>

      {/* Поле ввода количества */}
      <label className="mb-3 block">
        <span className="mb-1 block text-xs text-muted">Количество, шт.</span>
        <input
          type="number"
          min="1"
          step="1"
          value={volume}
          onChange={(e) => setVolume(e.target.value)}
          className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm tabular-nums outline-none focus:border-buy"
        />
      </label>

      {/* Итоговая сумма */}
      <div className="mb-4 flex items-center justify-between rounded-md bg-bg px-3 py-2 text-sm">
        <span className="text-muted">Сумма</span>
        <span className="font-semibold tabular-nums">{formatMoney(total)} BYN</span>
      </div>

      {/* Доходность к погашению */}
      {ytm !== null && (
        <div className="mb-4 flex items-center justify-between rounded-md bg-bg px-3 py-2 text-sm">
          <span className="text-muted">Доходность (YTM)</span>
          <span className={`font-semibold tabular-nums ${ytm >= 0 ? 'text-buy' : 'text-sell'}`}>
            {formatMoney(ytm * 100)}%
          </span>
        </div>
      )}

      {/* Кнопка отправки */}
      <button
        disabled={executing || priceNum <= 0 || volumeNum <= 0}
        onClick={handleSubmit}
        className={`w-full rounded-md py-3 text-sm font-semibold text-bg transition disabled:opacity-50 ${
          side === 'buy' ? 'bg-buy hover:brightness-110' : 'bg-sell hover:brightness-110'
        }`}
      >
        {executing 
          ? 'Обработка...' 
          : side === 'buy' 
            ? `Поставить заявку на покупку` 
            : `Поставить заявку на продажу`
        }
      </button>
    </div>
  );
};