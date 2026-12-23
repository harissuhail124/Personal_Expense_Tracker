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

const CATEGORIES = [
  { key: 'Food', color: '#d97706' },
  { key: 'Travel', color: '#2563eb' },
  { key: 'Bills', color: '#7c3aed' },
  { key: 'Other', color: '#64748b' },
];

function formatPKR(value) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value);
}

function CategoryBreakdown({ expenses }) {
  const onlyExpenses = expenses.filter((item) => item.type === 'Expense');
  const totalExpense = onlyExpenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalIncome = expenses
    .filter((item) => item.type === 'Income')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const incomeUsed =
    totalIncome > 0 ? Math.min(100, Math.round((totalExpense / totalIncome) * 100)) : 0;

  return (
    <section className="panel breakdown-panel" aria-label="Spending by category">
      <div className="panel-header">
        <div>
          <h2>Spending Breakdown</h2>
          <p className="panel-subtitle">Distribution across expense categories</p>
        </div>
      </div>

      <div className="breakdown-rows">
        {CATEGORIES.map((cat) => {
          const amount = onlyExpenses
            .filter((item) => item.category === cat.key)
            .reduce((sum, item) => sum + Number(item.amount || 0), 0);
          const pct = totalExpense > 0 ? Math.round((amount / totalExpense) * 100) : 0;

          return (
            <div key={cat.key} className="breakdown-row">
              <div className="breakdown-row-head">
                <span className="breakdown-label">{cat.key}</span>
                <span className="breakdown-figure">
                  {formatPKR(amount)} <span className="muted-pct">{pct}%</span>
                </span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${pct}%`, backgroundColor: cat.color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="breakdown-summary">
        <div className="breakdown-row-head">
          <span className="breakdown-label">Income utilized</span>
          <strong className="breakdown-figure">{incomeUsed}%</strong>
        </div>
        <div className="bar-track thin">
          <div
            className="bar-fill neutral"
            style={{ width: `${incomeUsed}%` }}
          />
        </div>
        <p className="breakdown-footnote">
          {formatPKR(totalExpense)} spent of {formatPKR(totalIncome)} total income
        </p>
      </div>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('expense-tracker-theme-v3') || 'dark';
  });
  const [expenses, setExpenses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('expense-tracker-theme-v3', theme);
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
      `Delete "${expense.title}"? This action cannot be undone.`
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
      <main className="container main">
        {error && (
          <div className="alert-error" role="alert">
            <span>{error}</span>
            <button
              type="button"
              className="alert-close"
              onClick={() => setError('')}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        <div className="page-heading">
          <h2>Financial Overview</h2>
          <p>Summary calculated across all stored income and expense entries.</p>
        </div>

        <SummaryCards expenses={expenses} />

        <div className="workspace-grid">
          <ExpenseForm
            onSubmit={handleFormSubmit}
            editingExpense={editingExpense}
            onCancelEdit={handleCancelEdit}
            submitting={submitting}
          />
          <CategoryBreakdown expenses={expenses} />
        </div>

        <section className="panel ledger-panel">
          <div className="panel-header">
            <div>
              <h2>Transactions</h2>
              <p className="panel-subtitle">Filter by category, edit inline, or remove entries.</p>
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
          <span>Personal Expense Tracker</span>
          <span>Haris Suhail · 2522-4CS-011 · Option C</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
