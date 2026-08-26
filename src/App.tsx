import { Layout } from '@/components/Layout';
import { useMockApi } from '@/hooks/useMockApi';
import { useOrderBookUpdates } from '@/hooks/useOrderBookUpdates';
import { usePriceUpdates } from '@/hooks/usePriceUpdates';
import { Spinner } from '@/components/Spinner';
import { useStore } from '@/store/useStore';

const AppInner = () => {
  useOrderBookUpdates();
  usePriceUpdates();
  return <Layout />;
};

export default function App() {
  const loading = useStore((s) => s.loading);
  useMockApi();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-bg">
        <Spinner size={48} />
      </div>
    );
  }
  return <AppInner />;
}