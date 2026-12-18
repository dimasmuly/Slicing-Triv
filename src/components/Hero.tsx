import heroImage from '../assets/img/hero.png';
import { registerUrl } from '../data/links';
import { Chevron } from './Chevron';

export function Hero() {
  return (
    <section className="hero">
      <div className="container split">
        <img
          className="split__image"
          src={heroImage}
          width="1142"
          height="1024"
          alt="Ilustrasi para trader merayakan kemenangan di sekeliling piala"
        />
        <div className="hero__text">
          <h1>Triv Trading Competition</h1>
          <p className="hero__lead">
            Calling all Investor and Trader Karena <strong>#SemuaBisaMenang</strong>
          </p>
          <a className="button" href={registerUrl}>
            Daftar Sekarang <Chevron />
          </a>
          <p className="hero__period">*Periode kompetisi 20 Juni 2022 - 20 Juli 2022</p>
        </div>
      </div>
    </section>
  );
}
