const THEMES = [
  { id: 'midnight', label: 'Midnight' },
  { id: 'aurora', label: 'Aurora' },
  { id: 'indigo', label: 'Indigo' },
  { id: 'sunset', label: 'Sunset' },
];

function Header({ theme, onThemeChange }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="5" width="20" height="14" rx="3" />
              <line x1="2" y1="10" x2="22" y2="10" />
              <circle cx="17" cy="14.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <div>
            <h1>ExpenseFlow</h1>
            <p className="subtitle">Personal Expense Tracker · Income, Spending &amp; Balance</p>
          </div>
        </div>

        <div className="header-controls">
          <div className="theme-switcher" role="group" aria-label="Color theme">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`theme-btn ${theme === t.id ? 'active' : ''}`}
                onClick={() => onThemeChange(t.id)}
                title={`Switch to ${t.label} theme`}
              >
                <span className={`theme-dot dot-${t.id}`} aria-hidden="true" />
                {t.label}
              </button>
            ))}
          </div>
          <span className="badge-student">Haris Suhail · 2522-4CS-011</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
