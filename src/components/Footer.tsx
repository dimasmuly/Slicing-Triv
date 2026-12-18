import facebook from '../assets/icons/facebook.svg';
import instagram from '../assets/icons/instagram.svg';
import telegram from '../assets/icons/telegram.png';
import tiktok from '../assets/icons/tiktok.svg';
import x from '../assets/icons/x.svg';
import youtube from '../assets/icons/youtube.svg';
import logo from '../assets/img/logo-footer.png';
import { blogUrl, footerAssets, footerMenus, homeUrl, socials } from '../data/links';
import { LinkList } from './LinkList';

const socialIcons = [
  { label: 'YouTube', href: socials.youtube, icon: youtube },
  { label: 'Facebook', href: socials.facebook, icon: facebook },
  { label: 'TikTok', href: socials.tiktok, icon: tiktok },
  { label: 'X', href: socials.x, icon: x },
  { label: 'Instagram', href: socials.instagram, icon: instagram },
  { label: 'Telegram', href: socials.telegram, icon: telegram },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <a className="footer-logo" href={homeUrl}>
            <img src={logo} width="157" height="51" alt="Triv" />
          </a>
          {footerMenus.map(({ title, links }) => (
            <div key={title} className="footer-col">
              <h3>{title}</h3>
              <ul>
                <LinkList links={links} />
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-grid">
          {footerAssets.map((links, index) => (
            <div key={links[0].label} className={index === 0 ? 'footer-col' : 'footer-col footer-col--untitled'}>
              {index === 0 && <h3>Crypto &amp; Aset Digital Lain</h3>}
              <ul>
                <LinkList links={links} />
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© 2015 - 2026 Triv - Jual Beli Aset Digital Indonesia</p>
          <ul>
            {socialIcons.map(({ label, href, icon }) => (
              <li key={label}>
                <a href={href}>
                  <img src={icon} alt={label} />
                </a>
              </li>
            ))}
            <li>
              <a href={blogUrl}>Blog</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
