import { useStore } from '@/store/useStore';
import { formatMoney } from '@/utils/format';
import { TradeForm } from './TradeForm';

export const OrderBook = () => {
  const { bids, asks, snapshot } = useStore();
  const lastPrice = snapshot?.lastPrice ?? 0;

  const maxTotal = Math.max(
    bids[bids.length - 1]?.total ?? 1,
    asks[asks.length - 1]?.total ?? 1,
  );

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
      {/* Стакан */}
      <div className="rounded-xl border border-border bg-panel p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold">Стакан заявок</h2>
          <span className="text-xs text-muted">Обновление каждые 2 с</span>
        </div>

        {/* Шапка */}
        <div className="grid grid-cols-3 gap-2 border-b border-border pb-2 text-xs text-muted">
          <div>Объём</div>
          <div className="text-center">Цена, BYN</div>
          <div className="text-right">Всего</div>
        </div>

        {/* Аски (предложение) — от большей цены к меньшей */}
        <div className="flex flex-col-reverse">
          {asks.slice().reverse().map((a) => (
            <div key={`a-${a.price}`} className="relative grid grid-cols-3 gap-2 py-1 text-sm tabular-nums">
              <div
                className="absolute inset-y-0 right-0 bg-sell/10"
                style={{ width: `${(a.total / maxTotal) * 100}%` }}
              />
              <div className="relative text-right text-sell">{a.volume}</div>
              <div className="relative text-center font-medium text-sell">{formatMoney(a.price)}</div>
              <div className="relative text-right text-muted">{a.total}</div>
            </div>
          ))}
        </div>

        {/* Спред / последняя цена */}
        <div className="my-2 flex items-center justify-center rounded-md bg-panelLight py-2 text-sm">
          <span className="mr-2 h-2 w-2 rounded-full bg-buy animate-pulse" />
          <span className="font-semibold tabular-nums">{formatMoney(lastPrice)}</span>
          <span className="ml-2 text-xs text-muted">спред</span>
        </div>

        {/* Биды (спрос) */}
        <div>
          {bids.map((b) => (
            <div key={`b-${b.price}`} className="relative grid grid-cols-3 gap-2 py-1 text-sm tabular-nums">
              <div
                className="absolute inset-y-0 right-0 bg-buy/10"
                style={{ width: `${(b.total / maxTotal) * 100}%` }}
              />
              <div className="relative text-right text-buy">{b.volume}</div>
              <div className="relative text-center font-medium text-buy">{formatMoney(b.price)}</div>
              <div className="relative text-right text-muted">{b.total}</div>
            </div>
          ))}
        </div>

        {/* Сводка */}
        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-3 text-xs">
          <div>
            <div className="text-muted">Спрос</div>
            <div className="font-medium">{snapshot?.bid.from}–{snapshot?.bid.to}</div>
            <div className="text-muted">ср. объём {snapshot?.bid.avgVolume} шт.</div>
          </div>
          <div className="text-right">
            <div className="text-muted">Предложение</div>
            <div className="font-medium">{snapshot?.ask.from}–{snapshot?.ask.to}</div>
            <div className="text-muted">ср. объём {snapshot?.ask.avgVolume} шт.</div>
          </div>
        </div>
      </div>

      {/* Форма заявки */}
      <TradeForm />
    </div>
  );
};