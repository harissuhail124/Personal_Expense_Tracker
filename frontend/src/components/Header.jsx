const THEMES = [
  { id: 'dark', label: 'Dark' },
  { id: 'light', label: 'Light' },
  { id: 'slate', label: 'Slate' },
];

function Header({ theme, onThemeChange }) {
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 10h18M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
            </svg>
          </div>
          <div className="brand-text">
            <h1>Personal Expense Tracker</h1>
            <span className="brand-meta">Haris Suhail · 2522-4CS-011</span>
          </div>
        </div>

        <div className="topbar-actions">
          <div className="theme-control" role="group" aria-label="Appearance theme">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`theme-option ${theme === t.id ? 'active' : ''}`}
                onClick={() => onThemeChange(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
