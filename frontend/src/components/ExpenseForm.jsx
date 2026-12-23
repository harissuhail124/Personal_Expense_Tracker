import { useEffect, useState } from 'react';

const CATEGORIES = ['Food', 'Travel', 'Bills', 'Other'];
const TYPES = ['Expense', 'Income'];

const emptyForm = {
  title: '',
  amount: '',
  category: 'Food',
  date: new Date().toISOString().split('T')[0],
  type: 'Expense',
};

function ExpenseForm({ onSubmit, editingExpense, onCancelEdit, submitting }) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        title: editingExpense.title || '',
        amount: String(editingExpense.amount ?? ''),
        category: editingExpense.category || 'Food',
        date: editingExpense.date
          ? new Date(editingExpense.date).toISOString().split('T')[0]
          : '',
        type: editingExpense.type || 'Expense',
      });
      setErrors({});
    } else {
      setFormData(emptyForm);
      setErrors({});
    }
  }, [editingExpense]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validate() {
    const nextErrors = {};

    if (!formData.title.trim()) {
      nextErrors.title = 'Title is required.';
    }

    const numAmount = Number(formData.amount);
    if (formData.amount === '' || Number.isNaN(numAmount) || numAmount <= 0) {
      nextErrors.amount = 'Enter a valid amount greater than 0.';
    }

    if (!CATEGORIES.includes(formData.category)) {
      nextErrors.category = 'Select a valid category.';
    }

    if (!formData.date || Number.isNaN(new Date(formData.date).getTime())) {
      nextErrors.date = 'Select a valid date.';
    }

    if (!TYPES.includes(formData.type)) {
      nextErrors.type = 'Select Income or Expense.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      title: formData.title.trim(),
      amount: Number(formData.amount),
      category: formData.category,
      date: formData.date,
      type: formData.type,
    };

    const success = await onSubmit(payload);
    if (success && !editingExpense) {
      setFormData(emptyForm);
      setErrors({});
    }
  }

  return (
    <section className={`panel form-panel ${editingExpense ? 'is-editing' : ''}`}>
      <div className="panel-header">
        <div>
          <h2>{editingExpense ? 'Edit Transaction' : 'Add Transaction'}</h2>
          <p className="panel-subtitle">
            {editingExpense
              ? `Modifying "${editingExpense.title}"`
              : 'Enter details to record an income or expense.'}
          </p>
        </div>
        {editingExpense && <span className="status-tag">Editing</span>}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field span-2">
            <label htmlFor="title">Description</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Monthly stipend, Cafeteria lunch"
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

          <div className="field">
            <label htmlFor="type">Type</label>
            <div className="segmented" role="group" aria-label="Transaction type">
              {TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`segmented-btn ${formData.type === t ? 'active' : ''}`}
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, type: t }));
                    if (errors.type) setErrors((prev) => ({ ...prev, type: '' }));
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            {errors.type && <span className="field-error">{errors.type}</span>}
          </div>

          <div className="field">
            <label htmlFor="amount">Amount (PKR)</label>
            <input
              id="amount"
              name="amount"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
            />
            {errors.amount && <span className="field-error">{errors.amount}</span>}
          </div>

          <div className="field">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <span className="field-error">{errors.category}</span>}
          </div>

          <div className="field">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
            />
            {errors.date && <span className="field-error">{errors.date}</span>}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting
              ? 'Saving...'
              : editingExpense
                ? 'Save Changes'
                : 'Add Transaction'}
          </button>
          {editingExpense && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onCancelEdit}
              disabled={submitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ExpenseForm;
