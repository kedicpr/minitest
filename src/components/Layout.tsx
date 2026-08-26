import { Header } from './Header';
import { OrderBook } from './OrderBook';
import { Overview } from './Overview';
import { History } from './History';
import { Analytics } from './Analytics';
import { useStore } from '@/store/useStore';

export const Layout = () => {
  const tab = useStore((s) => s.tab);

  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-4">
        {tab === 'orderbook' && <OrderBook />}
        {tab === 'overview' && <Overview />}
        {tab === 'history' && <History />}
        {tab === 'analytics' && <Analytics />}
      </main>
      <footer className="border-t border-border bg-panel py-3 text-center text-xs text-muted">
        Мини-биржа · Демо-режим · Данные обновляются автоматически
      </footer>
    </div>
  );
};