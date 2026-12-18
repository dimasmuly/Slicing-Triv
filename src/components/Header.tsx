import { useState } from 'react';
import logo from '../assets/img/logo.png';
import { homeUrl, languages, liveRate, loginUrl, menu, registerUrl, serviceMenu } from '../data/links';
import { LinkList } from './LinkList';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServiceOpen, setIsServiceOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="topbar">
        <ul className="container topbar__list">
          <li>
            <a href={loginUrl}>Login</a>
          </li>
          <li>
            <a className="topbar__signup" href={registerUrl}>
              Sign Up
            </a>
          </li>
          <li className="topbar__lang">
            {languages.map(({ code, label, href }) => (
              <a key={code} href={href} hrefLang={code} aria-current={code === 'id' || undefined}>
                {label}
              </a>
            ))}
          </li>
        </ul>
      </div>

      <nav className="menubar" aria-label="Menu utama">
        <div className="container menubar__inner">
          <a className="menubar__logo" href={homeUrl}>
            <img src={logo} width="303" height="100" alt="Triv" />
          </a>
          <button
            type="button"
            className="menubar__toggle"
            aria-expanded={isMenuOpen}
            aria-controls="menu"
            aria-label="Menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <ul className="menu" id="menu">
            <LinkList links={[liveRate]} />
            <li className="menu__parent">
              <button
                type="button"
                aria-expanded={isServiceOpen}
                aria-controls="submenu"
                onClick={() => setIsServiceOpen((open) => !open)}
              >
                Service
              </button>
              <ul className="submenu" id="submenu">
                <LinkList links={serviceMenu} />
              </ul>
            </li>
            <LinkList links={menu} />
          </ul>
        </div>
      </nav>
    </header>
  );
}
