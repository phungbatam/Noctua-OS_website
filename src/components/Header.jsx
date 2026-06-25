import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import './Header.css';

export default function Header({ menuOpen, onToggleMenu }) {
  const location = useLocation();
  const { t } = useTranslation();

  return (
    <header className="header">
      <button
        className={`hamburger${menuOpen ? ' open' : ''}`}
        onClick={onToggleMenu}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      >
        <span className="hamburger-line" />
        <span className="hamburger-line" />
        <span className="hamburger-line" />
      </button>
      <h1 className="header-title">{t(`header.titles.${location.pathname}`, 'Noctua OS')}</h1>
      <div className="header-badge">
        <span className="badge badge-kernel">{t('header.monolithic')}</span>
        <span className="badge badge-arch">{t('header.arch')}</span>
      </div>
      <LanguageSwitcher />
    </header>
  );
}
