'use client';

import { useEffect, useState } from 'react';

interface AnimatedPacketProps {
  direction: 'to-server' | 'to-client';
  label: string;
  delay?: number;
  color?: string;
  onComplete?: () => void;
}

export default function AnimatedPacket({
  direction,
  label,
  delay = 0,
  color = 'bg-blue-500',
  onComplete,
}: AnimatedPacketProps) {
  const [position, setPosition] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      setPosition(100);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (position === 100 && onComplete) {
      const timer = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [position, onComplete]);

  if (!isVisible) return null;

  const translateY = direction === 'to-server' ? position : -position;

  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 transition-transform duration-1000 ease-in-out"
      style={{
        transform: `translate(-50%, ${translateY}%)`,
        top: direction === 'to-server' ? '50%' : 'auto',
        bottom: direction === 'to-client' ? '50%' : 'auto',
      }}
    >
      <div className={`${color} rounded-lg px-4 py-2 text-white text-sm font-medium shadow-lg`}>
        {label}
      </div>
    </div>
  );
}
