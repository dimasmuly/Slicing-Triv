import harapan1 from '../assets/img/harapan-1.png';
import harapan2 from '../assets/img/harapan-2.png';
import harapan3 from '../assets/img/harapan-3.png';
import juara1 from '../assets/img/juara-1.png';
import juara2 from '../assets/img/juara-2.png';
import juara3 from '../assets/img/juara-3.png';
import medali1 from '../assets/img/medali-1.png';
import medali2 from '../assets/img/medali-2.png';
import medali3 from '../assets/img/medali-3.png';

export const competitionEnd = new Date('2022-07-20T00:00:00+07:00');

export interface Reward {
  rank: string;
  prize: string;
  image: string;
}

export const questRewards: Reward[] = [
  { rank: 'Juara 1', prize: 'Motor Vario', image: juara1 },
  { rank: 'Juara 2', prize: 'Macbook Air M1 2020', image: juara2 },
  { rank: 'Juara 3', prize: 'Samsung Galaxy Tab S7+', image: juara3 },
];

export const heroRewards: Reward[] = [
  { rank: 'Harapan 1', prize: 'Samsung S22 5G', image: harapan1 },
  { rank: 'Harapan 2', prize: 'Samsung S21 FE 5G', image: harapan2 },
  { rank: 'Harapan 3', prize: 'Samsung S20 FE', image: harapan3 },
];

export const leaders = [
  { rank: 1, name: 'Moch****', profit: 'Rp27,6m', medal: medali1 },
  { rank: 2, name: 'Irna****', profit: 'Rp21m', medal: medali2 },
  { rank: 3, name: 'linatul********', profit: 'Rp5,82m', medal: medali3 },
];
