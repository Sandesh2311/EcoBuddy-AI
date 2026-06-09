import { useState } from 'react';
import { Bot, Gauge, Home, Leaf, Menu, X } from 'lucide-react';
import { useEcoBuddy } from './hooks/useEcoBuddy';
import HomePage from './pages/HomePage';
import AssessmentPage from './pages/AssessmentPage';
import DashboardPage from './pages/DashboardPage';
import CoachPage from './pages/CoachPage';
import ErrorBoundary from './components/ErrorBoundary';

const pages = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'assessment', label: 'Assessment', icon: Leaf },
  { id: 'dashboard', label: 'Dashboard', icon: Gauge },
  { id: 'coach', label: 'AI Coach', icon: Bot },
];

export default function App() {
  const eco = useEcoBuddy();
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
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0f7ea,transparent_34%),linear-gradient(135deg,#f8fffb_0%,#edf7f5_48%,#fff8ed_100%)] text-ink">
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
            aria-label="EcoBuddy AI home"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-forest text-white shadow-glow">
              <Leaf size={21} aria-hidden="true" />
            </span>
            <span className="text-left">
              <span className="block text-lg font-black">EcoBuddy AI</span>
              <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-forest sm:block">
                Carbon Coach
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
          <CurrentPage {...eco} navigate={navigate} />
        </ErrorBoundary>
      </main>

      <footer className="border-t border-white/70 bg-white/75 py-4">
        <div className="mx-auto max-w-7xl px-4 text-sm text-slate-600 sm:px-6 lg:px-8">
          EcoBuddy AI provides accessible carbon footprint tracking and reduction guidance for everyday users.
        </div>
      </footer>
    </div>
  );
}
