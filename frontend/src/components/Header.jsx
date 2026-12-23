const THEMES = [
  { id: 'indigo', label: 'Indigo' },
  { id: 'emerald', label: 'Emerald' },
  { id: 'midnight', label: 'Midnight' },
];

function Header({ theme, onThemeChange }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">₨</div>
          <div>
            <h1>Personal Expense Tracker</h1>
            <p className="subtitle">Track your income, expenses, and balance effortlessly</p>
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
