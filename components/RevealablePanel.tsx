'use client';

import { ReactNode, useEffect, useRef } from 'react';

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
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible && panelRef.current) {
      // Wait for the animation to start, then scroll
      setTimeout(() => {
        panelRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'end',
        });
      }, 100);
    }
  }, [isVisible]);

  return (
    <div
      ref={panelRef}
      className={`transition-all duration-500 ease-out overflow-hidden ${
        isVisible
          ? 'opacity-100 translate-y-0 max-h-[5000px]'
          : 'opacity-0 translate-y-4 max-h-0 pointer-events-none'
      } ${className}`}
    >
      {children}
    </div>
  );
}
