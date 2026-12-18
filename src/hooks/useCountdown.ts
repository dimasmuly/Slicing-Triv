import { useEffect, useState } from 'react';

/** Sisa waktu sampai `deadline` dalam detik. Berhenti menghitung setelah mencapai 0. */
export function useCountdown(deadline: Date) {
  const end = deadline.getTime();
  const [secondsLeft, setSecondsLeft] = useState(() => getSecondsLeft(end));
  const isOver = secondsLeft === 0;

  useEffect(() => {
    if (isOver) return;
    const timer = setInterval(() => setSecondsLeft(getSecondsLeft(end)), 1000);
    return () => clearInterval(timer);
  }, [end, isOver]);

  return secondsLeft;
}

const getSecondsLeft = (end: number) => Math.max(0, Math.floor((end - Date.now()) / 1000));
