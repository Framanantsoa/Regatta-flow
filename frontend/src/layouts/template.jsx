import { useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import {
  TrophyIcon,
  MapIcon,
  CalendarDaysIcon,
  UsersIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import '../assets/css/template.css';
import { AppLogo } from '../components/ui/app-logo';
import { MenuContainer } from '../components/ui/menu';
import { LanguageSwitcher } from '../components/ui/language';


const iconProps = {
    style: { width: '1.125rem', height: '1.125rem' },
    strokeWidth: 1.75,
    'aria-hidden': true,
};

const MENU_SECTIONS = [
    {
      label: 'Championship',
      items: [
          { to: '/standings', label: 'Standings', icon: <TrophyIcon {...iconProps} /> },
          { to: '/stages', label: 'Stages & Courses', icon: <MapIcon {...iconProps} /> },
          { to: '/seasons', label: 'Seasons', icon: <CalendarDaysIcon {...iconProps} /> },
          { to: '/rules', label: 'Points & Rules', icon: <ShieldCheckIcon {...iconProps} /> },
      ],
    },
    {
      label: 'Fleet & Logistics',
      items: [
          { to: '/ports', label: 'Ports & Distances', icon: <MapPinIcon {...iconProps} /> },
          { to: '/crews', label: 'Crews & Sponsors', icon: <UsersIcon {...iconProps} /> },
      ],
    },
];

export function Template({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [lang, setLang] = useState('en');
    const { pathname } = useLocation();

    const isHomePage = pathname === '/';

    const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="rf-shell">
      {/* Sticky Glassmorphic Header */}
      <header className="rf-navbar">
        <nav
          className="is-flex is-align-items-center is-justify-content-space-between"
          style={{ minHeight: '3.5rem', width: '100%' }}
          role="navigation"
          aria-label="main navigation"
        >
          {/* Left: Mobile Sandwich + Brand Logo */}
          <div className="is-flex is-align-items-center" style={{ gap: '0.5rem' }}>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen((prev) => !prev)}
              className={`navbar-burger is-hidden-desktop ml-0 ${sidebarOpen ? 'is-active' : ''}`}
              style={{ borderRadius: '8px' }}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>

            <NavLink
              to="/"
              onClick={closeSidebar}
              className="is-flex is-align-items-center px-2 py-1"
              style={{ textDecoration: 'none' }}
            >
              <AppLogo />
            </NavLink>
          </div>

          {/* Right: Language Switcher */}
          <div className="is-flex is-align-items-center pr-2">
            <LanguageSwitcher lang={lang} onChange={setLang} />
          </div>
        </nav>
      </header>

      {/* Mobile Collapsible Navigation Drawer */}
      {sidebarOpen && (
        <div className="rf-mobile-drawer is-hidden-desktop">
          {MENU_SECTIONS.map((section) => (
            <MenuContainer
              key={section.label}
              label={section.label}
              items={section.items}
              onItemClick={closeSidebar}
            />
          ))}
        </div>
      )}

      {/* Main Workspace: Fixed-Width Desktop Sidebar + Fluid Content */}
      <div className="is-flex is-flex-grow-1">
        <aside className="rf-sidebar is-hidden-touch">
          {MENU_SECTIONS.map((section) => (
            <MenuContainer
              key={section.label}
              label={section.label}
              items={section.items}
              onItemClick={closeSidebar}
            />
          ))}
        </aside>

        <main className="rf-main">{children}</main>
      </div>

      {isHomePage && (
        <footer className="rf-footer">
          <div
            className="is-flex is-flex-wrap-wrap is-justify-content-space-between is-align-items-center"
            style={{ maxWidth: '1440px', margin: '0 auto', gap: '0.5rem' }}
          >
            <span>
              <strong style={{ color: '#0f172a' }}>RegattaFlow</strong> — Championship &amp; Fleet Telemetry
            </span>
            <span>High-Point Scoring • Official Race Timing</span>
          </div>
        </footer>
      )}
    </div>
  );
}
