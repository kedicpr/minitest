import { useEffect } from 'react';
import { useStore } from '@/store/useStore';

// Хук инициализации — загружает данные при первом рендере
export const useMockApi = () => {
  const init = useStore((s) => s.init);
  useEffect(() => { init(); }, [init]);
};