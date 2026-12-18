import laptopMobile from '../assets/img/laptop-mobile.png';
import laptop from '../assets/img/laptop.png';
import { registerUrl } from '../data/links';
import { Chevron } from './Chevron';

export function Registration() {
  return (
    <section className="register">
      <div className="register__text">
        <h2>Cara Pendaftaran</h2>
        <p>Cukup Memiliki Akun Triv dan Trading di Triv Selama Durasi Event</p>
        <a className="button" href={registerUrl}>
          Daftar Sekarang <Chevron />
        </a>
      </div>
      <picture className="register__image">
        <source media="(max-width: 767px)" srcSet={laptopMobile} width="952" height="1014" />
        <img src={laptop} width="1436" height="1014" alt="Tampilan Triv Exchange di laptop" />
      </picture>
    </section>
  );
}
