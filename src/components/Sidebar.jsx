import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Sidebar.css';

const sections = [
  { sectionKey: 'section_start', links: [
    { to: '/', key: 'home', icon: '⌂' },
    { to: '/installation', key: 'installation', icon: '💿' },
    { to: '/build-guide', key: 'buildGuide', icon: '⚡' },
  ]},
  { sectionKey: 'section_internals', links: [
    { to: '/boot-flow', key: 'bootFlow', icon: '⏩' },
    { to: '/subsystems', key: 'subsystems', icon: '▦' },
    { to: '/drivers', key: 'drivers', icon: '⚙' },
  ]},
  { sectionKey: 'section_reference', links: [
    { to: '/commands', key: 'commands', icon: '〉' },
    { to: '/filesystem', key: 'filesystem', icon: '📁' },
    { to: '/config', key: 'config', icon: '⚙' },
    { to: '/syscalls', key: 'syscalls', icon: '⇄' },
  ]},
  { sectionKey: 'section_about', links: [
    { to: '/credits', key: 'credits', icon: '★' },
  ]},
];

export default function Sidebar({ menuOpen }) {
  const { t } = useTranslation();

  return (
    <aside className={`sidebar${menuOpen ? ' sidebar--open' : ''}`}>
      <div className="sidebar-brand">
        <div className="sidebar-logo">🦉</div>
        <div>
          <div className="sidebar-title">Noctua OS</div>
          <div className="sidebar-subtitle">Documentation</div>
        </div>
      </div>
      <nav className="sidebar-nav">
        {sections.map(section => (
          <div key={section.sectionKey}>
            <div className="sidebar-section">{t(`sidebar.${section.sectionKey}`)}</div>
            {section.links.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `sidebar-link${isActive ? ' active' : ''}`
                }
              >
                <span className="sidebar-icon">{link.icon}</span>
                {t(`sidebar.${link.key}`)}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-version">v1.0</div>
        <div className="sidebar-platform">x86 32-bit</div>
      </div>
    </aside>
  );
}