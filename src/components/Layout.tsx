import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Mail, Code2 as Github, Rss } from 'lucide-react';
import ThemeMenu from './ThemeMenu';
import { useEdition } from '../app/context';
import { profile } from '../content/profile';
import { localPath, stripLanguage, asset, sections } from '../utils/routes';
import type { Theme } from '../types/content';

export function Layout({ children }: { children: ReactNode }) {
  const { language, t } = useEdition();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('classic');
  const [today, setToday] = useState(t.issueDate);
  useEffect(() => {
    const selected = document.documentElement.dataset.theme;
    if (selected === 'night' || selected === 'modern') setTheme(selected);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    setToday(
      new Intl.DateTimeFormat(language === 'th' ? 'th-TH-u-ca-gregory' : 'en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'Asia/Bangkok',
      }).format(new Date()),
    );
    setMenuOpen(false);
    if (!location.hash) window.scrollTo(0, 0);
  }, [language, location.pathname, location.hash]);
  const switchLanguage = () => {
    const next = language === 'en' ? 'th' : 'en';
    try {
      localStorage.setItem('hall-language', next);
    } catch {
      /* Storage is optional. */
    }
    navigate(localPath(stripLanguage(location.pathname), next));
  };
  const switchTheme = (value: Theme) => {
    setTheme(value);
    document.documentElement.dataset.theme = value;
    try {
      localStorage.setItem('hall-theme', value);
    } catch {
      /* Storage is optional. */
    }
  };
  return (
    <>
      <a href="#main" className="skip-link">
        {t.skip}
      </a>
      <div className="paper-shell" id="top">
        <header className="newspaper-header">
          <div className="topbar">
            <span className="location">{profile.location[language]}</span>
            <span className="today">{today}</span>
            <div className="edition-controls">
              <button
                className="language-button"
                onClick={switchLanguage}
                aria-label={`${t.language}: ${language === 'en' ? 'EN / ไทย' : 'ไทย / EN'}`}
              >
                {language === 'en' ? 'EN / ไทย' : 'ไทย / EN'}
              </button>
              <span className="control-rule" />
              <ThemeMenu theme={theme} onChange={switchTheme} />
            </div>
          </div>
          <div className="masthead-row">
            <div className="masthead-side">
              <span className="kicker">{t.commissioned}</span>
              <span>EST. 2026</span>
            </div>
            <Link
              className="masthead"
              to={localPath('/', language)}
              aria-label="The Hall Times — Front Page"
            >
              The Hall Times
            </Link>
            <div className="masthead-side right">
              <span className="kicker">{profile.title[language]}</span>
              <span>{profile.specialty[language]}</span>
            </div>
          </div>
          <div className="masthead-sub">
            <span>{t.edition}</span>
            <span className="journal-label">{t.independent}</span>
            <span>{t.tagline}</span>
          </div>
          <nav aria-label={language === 'en' ? 'Main navigation' : 'เมนูหลัก'} className="main-nav">
            <button
              className="mobile-toggle"
              aria-expanded={menuOpen}
              aria-controls="section-links"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
              {menuOpen ? t.close : t.menu}
            </button>
            <div className={`nav-links ${menuOpen ? 'is-open' : ''}`} id="section-links">
              <NavLink to={localPath('/', language)} end>
                {t.front}
              </NavLink>
              {sections.map((section) => (
                <NavLink key={section} to={localPath(`/${section}`, language)}>
                  {t[section]}
                </NavLink>
              ))}
            </div>
          </nav>
        </header>
        <main id="main" tabIndex={-1} key={location.pathname}>
          {children}
        </main>
        <footer className="newspaper-footer">
          <div className="footer-top">
            <Link to={localPath('/', language)} className="footer-masthead">
              The Hall Times
            </Link>
            <p>{t.footerLine}</p>
            <a href="#top">{t.backTop}</a>
          </div>
          <div className="footer-bottom">
            <span>© 2026 {t.rights}</span>
            <div>
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Mail size={17} />
              </a>
              <a
                href={profile.github}
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={17} />
              </a>
              <a href={asset(language === 'th' ? 'th/rss.xml' : 'rss.xml')} aria-label={t.rss}>
                <Rss size={17} />
              </a>
            </div>
            <span>{profile.location[language]}</span>
          </div>
        </footer>
      </div>
    </>
  );
}
