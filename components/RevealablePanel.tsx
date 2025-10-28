'use client';

import { ReactNode } from 'react';

interface RevealablePanelProps {
  isVisible: boolean;
  children: ReactNode;
  className?: string;
}

export default function RevealablePanel({
  isVisible,
  children,
  className = '',
}: RevealablePanelProps) {
  return (
    <div
      className={`transition-all duration-500 ease-out ${
        isVisible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
      } ${className}`}
      style={{
        visibility: isVisible ? 'visible' : 'hidden',
      }}
    >
      {children}
    </div>
  );
}
