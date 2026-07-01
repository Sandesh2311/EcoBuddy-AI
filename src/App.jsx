import { useState } from 'react';
import { Bot, Gauge, Home, LineChart, Menu, X } from 'lucide-react';
import { useAshXCarbon } from './hooks/useAshXCarbon';
import { NAV_PAGES } from './config/appConfig';
import HomePage from './pages/HomePage';
import AssessmentPage from './pages/AssessmentPage';
import DashboardPage from './pages/DashboardPage';
import CoachPage from './pages/CoachPage';
import ErrorBoundary from './components/ErrorBoundary';

const ICONS = {
  home: Home,
  assessment: LineChart,
  dashboard: Gauge,
  coach: Bot,
};

// Developed by AshX Labs

const pages = NAV_PAGES.map((page) => ({
  ...page,
  icon: ICONS[page.id],
}));

export default function App() {
  const carbonState = useAshXCarbon();
  const [activePage, setActivePage] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const CurrentPage = {
    home: HomePage,
    assessment: AssessmentPage,
    dashboard: DashboardPage,
    coach: CoachPage,
  }[activePage];

  function navigate(page) {
    setActivePage(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#dcfce7,transparent_34%),linear-gradient(135deg,#f8fffb_0%,#edf7f5_48%,#ecfdf5_100%)] text-ink">
      <a
        href="#main-content"
        className="skip-link"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/75 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8" aria-label="Primary navigation">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2"
            aria-label="AshX Carbon home"
          >
            <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-carbon text-white shadow-glow">
              <img src="/ashxcarbon-logo.png" alt="" className="h-full w-full object-cover" />
            </span>
            <span className="text-left">
              <span className="block text-lg font-black">AshX Carbon</span>
              <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-forest sm:block">
                Smart Carbon Intelligence
              </span>
              <span className="hidden text-xs font-semibold text-slate-500 sm:block">
                by AshX Labs
              </span>
            </span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {pages.map((page) => (
              <button
                key={page.id}
                type="button"
                onClick={() => navigate(page.id)}
                className={`nav-button ${activePage === page.id ? 'nav-button-active' : ''}`}
                aria-current={activePage === page.id ? 'page' : undefined}
              >
                <page.icon size={17} aria-hidden="true" />
                {page.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-ink focus:outline-none focus:ring-2 focus:ring-forest md:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-white/70 bg-white/90 px-4 py-3 md:hidden">
            <div className="mx-auto grid max-w-7xl gap-2">
              {pages.map((page) => (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => navigate(page.id)}
                  className={`nav-button justify-start ${activePage === page.id ? 'nav-button-active' : ''}`}
                  aria-current={activePage === page.id ? 'page' : undefined}
                >
                  <page.icon size={17} aria-hidden="true" />
                  {page.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="main-content" tabIndex={-1}>
        <ErrorBoundary>
          <CurrentPage {...carbonState} navigate={navigate} />
        </ErrorBoundary>
      </main>

      <footer className="border-t border-white/70 bg-white/75 py-6">
        <div className="mx-auto max-w-7xl px-4 text-sm text-slate-600 sm:px-6 lg:px-8">
          <p className="font-black text-ink">Powered by AshX Labs</p>
          <p className="mt-1 font-semibold text-forest">Innovate &bull; Build &bull; Impact</p>
          <p className="mt-1">&copy; AshX Labs</p>
        </div>
      </footer>
    </div>
  );
}
