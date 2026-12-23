import { useEffect, useState } from 'react';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import ExpenseForm from './components/ExpenseForm';
import FilterBar from './components/FilterBar';
import ExpenseList from './components/ExpenseList';
import {
  fetchExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
} from './api';

const BREAKDOWN_CATEGORIES = [
  { key: 'Food', color: '#f59e0b' },
  { key: 'Travel', color: '#38bdf8' },
  { key: 'Bills', color: '#a78bfa' },
  { key: 'Other', color: '#94a3b8' },
];

function formatCompactPKR(value) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value);
}

function SpendingBreakdown({ expenses }) {
  const onlyExpenses = expenses.filter((item) => item.type === 'Expense');
  const totalExpense = onlyExpenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const totalIncome = expenses
    .filter((item) => item.type === 'Income')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const spentPercent =
    totalIncome > 0 ? Math.min(100, Math.round((totalExpense / totalIncome) * 100)) : 0;

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  const segments = BREAKDOWN_CATEGORIES.map((cat) => {
    const amount = onlyExpenses
      .filter((item) => item.category === cat.key)
      .reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const ratio = totalExpense > 0 ? amount / totalExpense : 0;
    const dash = ratio * circumference;
    const offset = -cumulative * circumference;
    cumulative += ratio;
    return {
      ...cat,
      amount,
      percent: totalExpense > 0 ? Math.round(ratio * 100) : 0,
      dash,
      offset,
    };
  });

  return (
    <section className="card breakdown-card" aria-label="Spending breakdown">
      <div className="card-header">
        <div>
          <h2>Spending Breakdown</h2>
          <p className="card-subtitle">Expenses grouped by category</p>
        </div>
      </div>

      <div className="donut-wrap">
        <svg viewBox="0 0 144 144" className="donut-chart" role="img" aria-label="Expense donut chart">
          <circle
            cx="72"
            cy="72"
            r={radius}
            fill="none"
            className="donut-track"
            strokeWidth="16"
          />
          {totalExpense > 0 &&
            segments.map(
              (seg) =>
                seg.amount > 0 && (
                  <circle
                    key={seg.key}
                    cx="72"
                    cy="72"
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth="16"
                    strokeDasharray={`${seg.dash} ${circumference}`}
                    strokeDashoffset={seg.offset}
                    strokeLinecap="butt"
                    transform="rotate(-90 72 72)"
                  />
                )
            )}
        </svg>
        <div className="donut-center">
          <span className="donut-caption">Spent</span>
          <strong className="donut-total">{formatCompactPKR(totalExpense)}</strong>
        </div>
      </div>

      <ul className="breakdown-list">
        {segments.map((seg) => (
          <li key={seg.key} className="breakdown-item">
            <span className="breakdown-name">
              <span className="breakdown-dot" style={{ background: seg.color }} />
              {seg.key}
            </span>
            <span className="breakdown-values">
              <strong>{formatCompactPKR(seg.amount)}</strong>
              <span className="breakdown-pct">{seg.percent}%</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="budget-meter">
        <div className="budget-meter-label">
          <span>Income Used</span>
          <strong>{spentPercent}%</strong>
        </div>
        <div className="budget-track">
          <div
            className={`budget-fill ${spentPercent > 85 ? 'warn' : ''}`}
            style={{ width: `${spentPercent}%` }}
          />
        </div>
      </div>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('expense-tracker-theme-v2') || 'midnight';
  });
  const [expenses, setExpenses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('expense-tracker-theme-v2', theme);
  }, [theme]);

  async function loadExpenses() {
    try {
      setError('');
      setLoading(true);
      const data = await fetchExpenses();
      setExpenses(data);
    } catch (err) {
      setError(err.message || 'Could not load transactions. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadExpenses();
  }, []);

  async function handleFormSubmit(payload) {
    try {
      setError('');
      setSubmitting(true);

      if (editingExpense) {
        const updated = await updateExpense(editingExpense._id, payload);
        setExpenses((prev) =>
          prev.map((item) => (item._id === updated._id ? updated : item))
        );
        setEditingExpense(null);
      } else {
        const created = await createExpense(payload);
        setExpenses((prev) => [created, ...prev]);
      }

      return true;
    } catch (err) {
      setError(err.message || 'Failed to save transaction. Please try again.');
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  function handleEdit(expense) {
    setEditingExpense(expense);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleCancelEdit() {
    setEditingExpense(null);
  }

  async function handleDelete(expense) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${expense.title}"?`
    );
    if (!confirmed) return;

    try {
      setError('');
      await deleteExpense(expense._id);
      setExpenses((prev) => prev.filter((item) => item._id !== expense._id));
      if (editingExpense && editingExpense._id === expense._id) {
        setEditingExpense(null);
      }
    } catch (err) {
      setError(err.message || 'Failed to delete transaction. Please try again.');
    }
  }

  const filteredExpenses =
    selectedCategory === 'All'
      ? expenses
      : expenses.filter((item) => item.category === selectedCategory);

  return (
    <div className="app">
      <Header theme={theme} onThemeChange={setTheme} />
      <main className="container main-content">
        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="error-close"
              onClick={() => setError('')}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        <SummaryCards expenses={expenses} />

        <div className="dashboard-grid">
          <ExpenseForm
            onSubmit={handleFormSubmit}
            editingExpense={editingExpense}
            onCancelEdit={handleCancelEdit}
            submitting={submitting}
          />
          <SpendingBreakdown expenses={expenses} />
        </div>

        <section className="card list-card">
          <div className="card-header">
            <div>
              <h2>Transactions Ledger</h2>
              <p className="card-subtitle">All income and expense records synced with MongoDB Atlas</p>
            </div>
          </div>
          <FilterBar
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            count={filteredExpenses.length}
          />
          <ExpenseList
            expenses={filteredExpenses}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>Personal Expense Tracker · Option C Final Lab Exam</span>
          <span>React (Vite) · Express · MongoDB Atlas · Vercel</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
