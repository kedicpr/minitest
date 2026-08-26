import { useStore } from '@/store/useStore';
import { formatMoney, formatDate } from '@/utils/format';
import { PriceChart } from './PriceChart';

export const Overview = () => {
  const { snapshot, bond } = useStore();
  if (!snapshot || !bond) return null;

  const rows: [string, string][] = [
    ['Тикер', bond.ticker],
    ['Номинал', `${formatMoney(bond.nominal)} BYN`],
    ['Погашение', formatDate(bond.maturity)],
    ['Макс. дня', `${formatMoney(snapshot.dayHigh)} BYN`],
    ['Мин. дня', `${formatMoney(snapshot.dayLow)} BYN`],
    ['Объём дня', `${snapshot.volume} шт.`],
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-panel p-4">
        <h2 className="mb-3 text-sm font-semibold">График цены</h2>
        <PriceChart />
      </div>

      <div className="rounded-xl border border-border bg-panel p-4">
        <h2 className="mb-3 text-sm font-semibold">Параметры облигации</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {rows.map(([k, v]) => (
            <div key={k} className="rounded-md bg-bg px-3 py-2">
              <div className="text-xs text-muted">{k}</div>
              <div className="text-sm font-medium tabular-nums">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};