import prizesImage from '../assets/img/hadiah.png';
import sideQuestImage from '../assets/img/side-quest.png';
import weeklyQuestImage from '../assets/img/weekly-quest.png';
import { heroRewards, questRewards } from '../data/competition';
import { sideQuestUrl } from '../data/links';
import { Chevron } from './Chevron';
import { RewardList } from './RewardList';
import { SectionTitle } from './SectionTitle';

export function Rewards() {
  return (
    <section className="rewards">
      <div className="container">
        <div className="split">
          <img
            className="split__image"
            src={prizesImage}
            width="553"
            height="283"
            alt="Hadiah kompetisi: motor, laptop, tablet, dan ponsel"
          />
          <div className="rewards__intro">
            <h2>
              #SemuaBisaMenang karena semakin banyak kamu trading semakin banyak hadiah yang bisa kamu dapatkan !
            </h2>
            <p>Mulai trading hanya dengan 50rb rupiah di Triv dan dapatkan hadiahnya.</p>
          </div>
        </div>

        <div className="divider divider--intro" />

        <SectionTitle>TRIV QUEST REWARD</SectionTitle>
        <RewardList rewards={questRewards} size="juara" />

        <SectionTitle>TRIV HEROES</SectionTitle>
        <RewardList rewards={heroRewards} size="harapan" />

        <div className="divider divider--tall" />

        <a className="quest" href={sideQuestUrl}>
          <div className="quest__text">
            <h2>SIDE QUEST</h2>
            <p>
              Klik untuk lihat info detail
              <Chevron />
            </p>
            <p>Juara favorit:</p>
            <p>
              <strong>Xiaomi Watch S1 Active</strong>
            </p>
          </div>
          <img src={sideQuestImage} width="1098" height="657" alt="Tiga jam tangan Xiaomi Watch S1 Active" />
        </a>

        <div className="quest">
          <div className="quest__text">
            <h2>WEEKLY QUEST JOURNEY</h2>
            <p>Updated every week!!</p>
            <p>Juara Mingguan</p>
            <p>
              <strong>Total Hadiah 10 juta + Triv Merch</strong>
            </p>
          </div>
          <img
            src={weeklyQuestImage}
            width="1149"
            height="939"
            alt="Hoodie Triv, koin, dan uang tunai, dihitung berdasarkan persentase return"
          />
        </div>
      </div>
    </section>
  );
}
