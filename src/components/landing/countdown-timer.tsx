"use client";

import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CountdownTimer({ className, iconClassName, text = "OFERTA EXPIRA EM" }: { className?: string; iconClassName?: string, text?: string }) {
  const [timeLeft, setTimeLeft] = useState({
    minutes: 8,
    seconds: 28,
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
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={cn("flex items-center justify-center gap-3 text-red-500 font-bold", className)}>
      <Clock className={cn("animate-pulse", iconClassName)} />
      {text}: {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
    </div>
  );
}
