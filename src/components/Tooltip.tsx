import { ReactNode, useState } from 'react';

// Универсальный tooltip при наведении
export const Tooltip = ({ children, content }: { children: ReactNode; content: ReactNode }) => {
  const [show, setShow] = useState(false);
  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && (
        <span className="absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-md bg-panelLight border border-border px-3 py-2 text-xs text-text shadow-lg">
          {content}
          <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-panelLight" />
        </span>
      )}
    </span>
  );
};