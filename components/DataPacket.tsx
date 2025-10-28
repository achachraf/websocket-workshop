'use client';

import { useEffect, useState } from 'react';

interface DataPacketProps {
  direction: 'to-server' | 'to-client';
  data: string;
  delay?: number;
  onComplete?: () => void;
  type?: 'http' | 'websocket';
}

export default function DataPacket({
  direction,
  data,
  delay = 0,
  onComplete,
  type = 'http',
}: DataPacketProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setIsVisible(true);
      setIsTransitioning(true);
    }, delay);

    const completeTimer = setTimeout(() => {
      setIsTransitioning(false);
      if (onComplete) {
        onComplete();
      }
      // Hide after complete
      setTimeout(() => setIsVisible(false), 200);
    }, delay + 1200);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(completeTimer);
    };
  }, [delay, onComplete]);

  if (!isVisible) return null;

  const colors = type === 'http'
    ? {
        bg: direction === 'to-server' ? 'from-purple-500 to-pink-500' : 'from-blue-500 to-cyan-500',
        glow: direction === 'to-server' ? 'rgba(168, 85, 247, 0.4)' : 'rgba(59, 130, 246, 0.4)',
      }
    : {
        bg: direction === 'to-server' ? 'from-green-500 to-emerald-500' : 'from-emerald-500 to-teal-500',
        glow: direction === 'to-server' ? 'rgba(34, 197, 94, 0.4)' : 'rgba(20, 184, 166, 0.4)',
      };

  return (
    <div
      className={`absolute left-1/2 -translate-x-1/2 ${
        direction === 'to-server' ? 'top-0 animate-packet-down' : 'bottom-0 animate-packet-up'
      } ${isTransitioning ? 'opacity-100' : 'opacity-0'} transition-opacity duration-200`}
      style={{
        filter: `drop-shadow(0 0 10px ${colors.glow})`,
      }}
    >
      <div className={`bg-gradient-to-br ${colors.bg} rounded-xl px-6 py-4 shadow-2xl border-2 border-white/30`}>
        <div className="flex items-center gap-3">
          {direction === 'to-server' ? (
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v10.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 17a1 1 0 01-1-1V5.414L6.707 7.707a1 1 0 11-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 5.414V16a1 1 0 01-1 1z" clipRule="evenodd" />
            </svg>
          )}
          <div className="text-white font-mono text-sm font-bold">
            {data}
          </div>
        </div>
      </div>
    </div>
  );
}
