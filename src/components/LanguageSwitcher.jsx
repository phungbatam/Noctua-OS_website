import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const current = i18n.language;

  const toggle = () => {
    const next = current === 'en' ? 'vi' : 'en';
    i18n.changeLanguage(next);
    localStorage.setItem('lang', next);
  };

  return (
    <button className="lang-switcher" onClick={toggle} title={current === 'en' ? 'Chuyển sang tiếng Việt' : 'Switch to English'}>
      <span className="lang-flag">{current === 'en' ? '🇬🇧' : '🇻🇳'}</span>
      <span className="lang-label">{current === 'en' ? 'EN' : 'VI'}</span>
    </button>
  );
}
