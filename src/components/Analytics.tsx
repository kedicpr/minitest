import { useMemo, useState } from 'react';
import { useStore } from '@/store/useStore';
import { formatMoney, formatDate } from '@/utils/format';
import { calcYTM } from '@/utils/ytm';
import { Tooltip } from './Tooltip';

export const Analytics = () => {
  const { bond, snapshot } = useStore();
  const [priceInput, setPriceInput] = useState<string>(String(snapshot?.lastPrice ?? 210));
  const price = parseFloat(priceInput) || 0;

  const ytm = useMemo(() => {
    if (!bond || price <= 0) return null;
    return calcYTM({
      price,
      nominal: bond.nominal,
      coupons: bond.coupons,
      maturity: bond.maturity,
    });
  }, [price, bond]);

  if (!bond) return null;

  // Общая сумма купонов
  const totalCoupons = bond.coupons.reduce((s, c) => s + c.amount, 0);
  const today = new Date();

  return (
    <div className="space-y-4">
      {/* Купоны */}
      <div className="rounded-xl border border-border bg-panel p-4">
        <h2 className="mb-3 text-sm font-semibold">График купонов</h2>
        <div className="grid gap-2 md:grid-cols-2">
          {bond.coupons.map((c, i) => {
            const d = new Date(c.date);
            const paid = d < today;
            return (
              <Tooltip
                key={i}
                content={
                  <div className="space-y-1">
                    <div className="font-semibold">Формула расчёта купона</div>
                    <div className="text-muted">Купон = Номинал × Ставка × (Дней/365)</div>
                    <div className="text-muted">Сумма: {formatMoney(c.amount)} BYN</div>
                    <div className="text-muted">Дата выплаты: {formatDate(c.date)}</div>
                  </div>
                }
              >
                <div className={`flex items-center justify-between rounded-md border px-3 py-2 text-sm ${
                  paid ? 'border-border bg-bg opacity-60' : 'border-buy/30 bg-buy/5'
                }`}>
                  <div>
                    <div className="text-xs text-muted">{formatDate(c.date)}</div>
                    <div className="font-medium tabular-nums">{formatMoney(c.amount)} BYN</div>
                  </div>
                  <span className={`rounded px-2 py-0.5 text-xs ${
                    paid ? 'bg-muted/20 text-muted' : 'bg-buy/20 text-buy'
                  }`}>
                    {paid ? 'Выплачен' : 'Ожидается'}
                  </span>
                </div>
              </Tooltip>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-md bg-bg px-3 py-2 text-sm">
          <span className="text-muted">Всего купонов за срок</span>
          <span className="font-semibold tabular-nums">{formatMoney(totalCoupons)} BYN</span>
        </div>
      </div>

      {/* Доходность */}
      <div className="rounded-xl border border-border bg-panel p-4">
        <h2 className="mb-3 text-sm font-semibold">Доходность к погашению (YTM)</h2>
        <label className="mb-3 block">
          <span className="mb-1 block text-xs text-muted">Цена покупки, BYN</span>
          <input
            type="number"
            step="0.01"
            value={priceInput}
            onChange={(e) => setPriceInput(e.target.value)}
            className="w-full rounded-md border border-border bg-bg px-3 py-2 text-sm tabular-nums outline-none focus:border-buy"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-md bg-bg px-3 py-2">
            <div className="text-xs text-muted">YTM (годовых)</div>
            <div className={`text-lg font-semibold tabular-nums ${
              (ytm ?? 0) >= 0 ? 'text-buy' : 'text-sell'
            }`}>
              {ytm !== null ? `${formatMoney(ytm * 100)}%` : '—'}
            </div>
          </div>
          <div className="rounded-md bg-bg px-3 py-2">
            <div className="text-xs text-muted">Премия к номиналу</div>
            <div className={`text-lg font-semibold tabular-nums ${
              price >= bond.nominal ? 'text-buy' : 'text-sell'
            }`}>
              {formatMoney(price - bond.nominal)} BYN
            </div>
          </div>
          <div className="rounded-md bg-bg px-3 py-2">
            <div className="text-xs text-muted">Текущая доходность</div>
            <div className="text-lg font-semibold tabular-nums">
              {price > 0 ? formatMoney((bond.coupons[0].amount / price) * 100) : '—'}%
            </div>
          </div>
          <div className="rounded-md bg-bg px-3 py-2">
            <div className="text-xs text-muted">Дней до погашения</div>
            <div className="text-lg font-semibold tabular-nums">
              {Math.max(0, Math.ceil((new Date(bond.maturity).getTime() - today.getTime()) / 86400000))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};