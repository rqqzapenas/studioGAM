"use client";

import { useEffect, useState } from 'react';
import { AlarmClock } from 'lucide-react';
import { cn } from '@/lib/utils';

const CountdownUnit = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="text-3xl md:text-4xl font-black text-white bg-black/30 rounded-md py-2 px-3 border border-purple-700 shadow-inner">
      {String(value).padStart(2, '0')}
    </div>
    <div className="text-xs text-purple-300 uppercase mt-1">{label}</div>
  </div>
);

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
    <div className={cn("flex items-center justify-center gap-2 md:gap-3 text-purple-400 font-bold text-lg mb-6", className)}>
        <AlarmClock className="w-6 h-6 md:w-7 md:h-7 text-purple-400 animate-pulse mr-2" />
        <CountdownUnit value={timeLeft.minutes} label="Minutos" />
        <div className="text-3xl md:text-4xl font-black text-white pb-6">:</div>
        <CountdownUnit value={timeLeft.seconds} label="Segundos" />
    </div>
  );
}
