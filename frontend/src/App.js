import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { PropertiesPanel } from './PropertiesPanel';
import { StatusStrip } from './StatusStrip';
import { useStore } from './store';
import { useEffect, useMemo, useState } from 'react';

const THEME_KEY = 'vs_theme';

const LogoMark = () => (
  <svg
    className="vs-logo"
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="vs_g" x1="4" y1="2" x2="26" y2="26" gradientUnits="userSpaceOnUse">
        <stop stopColor="#7C3AED" />
        <stop offset="1" stopColor="#22D3EE" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="26" height="26" rx="9" fill="url(#vs_g)" opacity="0.95" />
    <path
      d="M8.2 15.1c2.8-4.8 8.8-6.5 12-3.4"
      stroke="rgba(255,255,255,0.9)"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    <path
      d="M19.8 12.9c-2.8 4.8-8.8 6.5-12 3.4"
      stroke="rgba(0,0,0,0.25)"
      strokeWidth="2.1"
      strokeLinecap="round"
    />
  </svg>
);

function App() {
  const initialTheme = useMemo(() => {
    const stored = window.localStorage.getItem(THEME_KEY);
    return stored === 'light' ? 'light' : 'dark';
  }, []);
  const [theme, setTheme] = useState(initialTheme);
  const selectedNodeId = useStore((s) => s.selectedNodeId);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  return (
    <div className="vs-app">
      <header className="vs-header">
        <div className="vs-header__left">
          <LogoMark />
          <div>
            <div className="vs-header__brand">Frontend assessment by Divyansh Joshi</div>
            <div className="vs-header__tag">VectorShift — Pipeline builder</div>
          </div>
        </div>

        <div className="vs-header__right">
          <button
            type="button"
            className="vs-themeToggle"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <div className="vs-pill">Docs-style UI</div>
        </div>
      </header>

      <div className="vs-main">
        <aside className="vs-sidebar">
          <PipelineToolbar />
        </aside>

        <section className="vs-canvas">
          <PipelineUI />
        </section>

        <aside className="vs-properties-panel">
          <PropertiesPanel selectedNodeId={selectedNodeId} />
        </aside>
      </div>

      <footer className="vs-footer">
        <StatusStrip />
        <SubmitButton />
      </footer>
    </div>
  );
}

export default App;
