import { useStore } from '@/store/useStore';
import { formatMoney } from '@/utils/format';
import type { Tab } from '@/types';

const TABS: { id: Tab; label: string }[] = [
  { id: 'orderbook', label: 'Торги' },
  { id: 'overview', label: 'Обзор' },
  { id: 'history', label: 'История' },
  { id: 'analytics', label: 'Аналитика' },
];

export const Header = () => {
  const { tab, setTab, snapshot, bond } = useStore();
  const price = snapshot?.lastPrice ?? 0;
  const change = snapshot?.change ?? 0;
  const changePct = snapshot?.changePercent ?? 0;
  const up = change >= 0;

  return (
    <header className="border-b border-border bg-panel">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between">
        {/* Лого и тикер */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-buy to-blue-500 font-bold text-bg">
            M
          </div>
          <div>
            <div className="text-sm font-semibold">{bond?.ticker}</div>
            <div className="text-xs text-muted">Номинал {formatMoney(bond?.nominal ?? 0)} BYN</div>
          </div>
        </div>

        {/* Цена */}
        <div className="flex items-baseline gap-3">
          <span className="text-2xl font-bold tabular-nums">{formatMoney(price)}</span>
          <span className={`text-sm font-medium tabular-nums ${up ? 'text-buy' : 'text-sell'}`}>
            {up ? '+' : ''}{formatMoney(change)} ({up ? '+' : ''}{formatMoney(changePct)}%)
          </span>
          <span className="text-xs text-muted">BYN</span>
        </div>

        {/* Вкладки */}
        <nav className="flex gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition ${
                tab === t.id
                  ? 'bg-panelLight text-text'
                  : 'text-muted hover:text-text hover:bg-panelLight/50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};