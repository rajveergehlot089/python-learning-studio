import {
  BookOpen,
  CheckCircle2,
  Code2,
  Cpu,
  HelpCircle,
  Home,
  Moon,
  PlayCircle,
  Sun,
  Terminal,
} from 'lucide-react';
import type { AppView } from '../types/course';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  overallPercent: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: AppView; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Overview', icon: Home },
  { id: 'video', label: 'Video Player', icon: PlayCircle },
  { id: 'chapters', label: 'Chapters', icon: BookOpen },
  { id: 'playground', label: 'Playground', icon: Code2 },
  { id: 'visualizers', label: 'Visualizers', icon: Cpu },
  { id: 'quiz', label: 'Quiz Centre', icon: HelpCircle },
];

export function Navbar({
  activeView,
  onNavigate,
  overallPercent,
  theme,
  onToggleTheme,
}: NavbarProps) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={() => onNavigate('home')}
          aria-label="Python Learning Studio Home"
        >
          <span className="brand-mark">
            <Terminal size={18} />
          </span>
          <span>
            <span className="brand-title" style={{ display: 'block' }}>
              PYTHON LEARNING STUDIO
            </span>
            <span className="brand-sub" style={{ display: 'block' }}>
              WSB-215 Cohort-09 · Classes 23–27
            </span>
          </span>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-btn ${isActive ? 'active' : ''}`}
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <div className="progress-pill" title="Overall course completion">
            <CheckCircle2 size={14} style={{ color: 'var(--teal)' }} />
            <span className="progress-pill-label">Progress</span>
            <span>{overallPercent}%</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </div>
    </header>
  );
}
