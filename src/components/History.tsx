import { useStore } from '@/store/useStore';
import { formatMoney, formatTime } from '@/utils/format';

export const History = () => {
  const trades = useStore((s) => s.trades);

  return (
    <div className="rounded-xl border border-border bg-panel p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold">Последние сделки</h2>
        <span className="text-xs text-muted">{trades.length} записей</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-xs text-muted">
              <th className="pb-2 text-left font-normal">Время</th>
              <th className="pb-2 text-right font-normal">Цена, BYN</th>
              <th className="pb-2 text-right font-normal">Объём, шт.</th>
              <th className="pb-2 text-right font-normal">Сумма, BYN</th>
              <th className="pb-2 text-right font-normal">Сторона</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((t, i) => (
              <tr
                key={t.id}
                className={`border-b border-border/50 ${i === 0 ? (t.side === 'buy' ? 'flash-buy' : 'flash-sell') : ''}`}
              >
                <td className="py-2 tabular-nums text-muted">{formatTime(t.time)}</td>
                <td className={`py-2 text-right font-medium tabular-nums ${t.side === 'buy' ? 'text-buy' : 'text-sell'}`}>
                  {formatMoney(t.price)}
                </td>
                <td className="py-2 text-right tabular-nums">{t.volume}</td>
                <td className="py-2 text-right tabular-nums">{formatMoney(t.price * t.volume)}</td>
                <td className="py-2 text-right">
                  <span className={`rounded px-2 py-0.5 text-xs ${
                    t.side === 'buy' ? 'bg-buy/15 text-buy' : 'bg-sell/15 text-sell'
                  }`}>
                    {t.side === 'buy' ? 'Покупка' : 'Продажа'}
                  </span>
                </td>
              </tr>
            ))}
            {trades.length === 0 && (
              <tr><td colSpan={5} className="py-8 text-center text-muted">Нет сделок</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};