import type { Reward } from '../data/competition';

export function RewardList({ rewards, size }: { rewards: Reward[]; size: 'juara' | 'harapan' }) {
  return (
    <ul className={`reward-list reward-list--${size}`}>
      {rewards.map(({ rank, prize, image }) => (
        <li key={rank}>
          <img src={image} alt={rank} />
          <p>{prize}</p>
        </li>
      ))}
    </ul>
  );
}
