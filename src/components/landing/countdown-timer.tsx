"use client";

import { useEffect, useState } from 'react';
import { AlarmClock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CountdownTimer({ className }: { className?: string }) {
  const [timeLeft, setTimeLeft] = useState({
    minutes: 14,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        }
        if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        clearInterval(timer);
        return { minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={cn("flex items-center justify-center gap-2 text-purple-400 font-bold text-lg mb-6", className)}>
      <AlarmClock className="animate-pulse" />
      <span>A oferta termina em: {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}</span>
    </div>
  );
}
