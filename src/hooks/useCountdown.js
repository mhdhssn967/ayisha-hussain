import { useEffect, useState } from 'react';

function computeRemaining(targetTime) {
  const diff = Math.max(0, targetTime - Date.now());
  return {
    days: Math.floor(diff / 864e5),
    hours: Math.floor(diff / 36e5) % 24,
    minutes: Math.floor(diff / 6e4) % 60,
    seconds: Math.floor(diff / 1e3) % 60,
    isToday: diff === 0,
  };
}

export function useCountdown(targetDateIso) {
  const targetTime = new Date(targetDateIso).getTime();
  const [remaining, setRemaining] = useState(() => computeRemaining(targetTime));

  useEffect(() => {
    setRemaining(computeRemaining(targetTime));
    const timer = setInterval(() => {
      setRemaining(computeRemaining(targetTime));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetTime]);

  return remaining;
}
