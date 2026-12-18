import podium from '../assets/img/podium.png';
import { competitionEnd, leaders } from '../data/competition';
import { leaderboardUrl } from '../data/links';
import { Chevron } from './Chevron';
import { Countdown } from './Countdown';
import { SectionTitle } from './SectionTitle';

export function Leaderboard() {
  return (
    <section className="leaderboard">
      <div className="container">
        <SectionTitle>LEADERBOARD SAAT INI</SectionTitle>
        <Countdown deadline={competitionEnd} />

        <ol className="boards">
          {leaders.map(({ rank, name, profit, medal }) => (
            <li key={rank} className={`board board--${rank}`}>
              <img className="board__medal" src={medal} width="166" height="166" alt={`Peringkat ${rank}`} />
              <p className="board__name">{name}</p>
              <p className="board__amount">{profit}</p>
            </li>
          ))}
        </ol>
        <img className="podium" src={podium} width="2820" height="462" alt="" />

        <p className="leaderboard__more">
          <a className="button" href={leaderboardUrl}>
            Lihat Semua
            <Chevron />
          </a>
        </p>
      </div>
    </section>
  );
}
