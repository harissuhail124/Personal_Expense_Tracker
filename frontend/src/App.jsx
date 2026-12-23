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

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('expense-tracker-theme') || 'indigo';
  });
  const [expenses, setExpenses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('expense-tracker-theme', theme);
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

        <ExpenseForm
          onSubmit={handleFormSubmit}
          editingExpense={editingExpense}
          onCancelEdit={handleCancelEdit}
          submitting={submitting}
        />

        <section className="card list-card">
          <h2>Transactions</h2>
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
    </div>
  );
}

export default App;
