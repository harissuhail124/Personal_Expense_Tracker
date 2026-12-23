function formatDate(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatAmount(amount, type) {
  const formatted = new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 2,
  }).format(amount);
  return type === 'Income' ? `+${formatted}` : `-${formatted}`;
}

function ExpenseItem({ expense, onEdit, onDelete }) {
  return (
    <tr>
      <td data-label="Description" className="col-title">
        {expense.title}
      </td>
      <td data-label="Category">
        <span className="tag">{expense.category}</span>
      </td>
      <td data-label="Type">
        <span className={`type-indicator ${expense.type.toLowerCase()}`}>
          {expense.type}
        </span>
      </td>
      <td data-label="Date" className="col-date">
        {formatDate(expense.date)}
      </td>
      <td
        data-label="Amount"
        className={`col-amount ${expense.type === 'Income' ? 'is-income' : 'is-expense'}`}
      >
        {formatAmount(expense.amount, expense.type)}
      </td>
      <td data-label="Actions" className="col-actions">
        <button
          type="button"
          className="link-btn"
          onClick={() => onEdit(expense)}
          aria-label={`Edit ${expense.title}`}
        >
          Edit
        </button>
        <button
          type="button"
          className="link-btn danger"
          onClick={() => onDelete(expense)}
          aria-label={`Delete ${expense.title}`}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default ExpenseItem;
