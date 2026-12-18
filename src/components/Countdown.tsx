import clock from '../assets/img/jam.png';
import { useCountdown } from '../hooks/useCountdown';

export function Countdown({ deadline }: { deadline: Date }) {
  const secondsLeft = useCountdown(deadline);

  return (
    <div className="countdown">
      <img src={clock} width="192" height="192" alt="" />
      <p role="timer">{secondsLeft === 0 ? 'EXPIRED' : formatDuration(secondsLeft)}</p>
    </div>
  );
}

function formatDuration(totalSeconds: number) {
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${days} Hari : ${hours} Jam : ${minutes} Menit : ${seconds} Detik`;
}
