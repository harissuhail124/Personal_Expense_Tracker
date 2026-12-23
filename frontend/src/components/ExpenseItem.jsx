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
      <td data-label="Title" className="cell-title">{expense.title}</td>
      <td data-label="Category">
        <span className={`category-pill cat-${expense.category.toLowerCase()}`}>
          {expense.category}
        </span>
      </td>
      <td data-label="Type">
        <span className={`type-pill ${expense.type.toLowerCase()}`}>
          {expense.type}
        </span>
      </td>
      <td data-label="Date">{formatDate(expense.date)}</td>
      <td
        data-label="Amount"
        className={`cell-amount ${expense.type === 'Income' ? 'text-income' : 'text-expense'}`}
      >
        {formatAmount(expense.amount, expense.type)}
      </td>
      <td data-label="Actions" className="cell-actions">
        <button
          type="button"
          className="btn-action btn-edit"
          onClick={() => onEdit(expense)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn-action btn-delete"
          onClick={() => onDelete(expense)}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default ExpenseItem;
