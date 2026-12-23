function formatCurrency(value) {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 2,
  }).format(value);
}

function SummaryCards({ expenses }) {
  const totalIncome = expenses
    .filter((item) => item.type === 'Income')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const totalExpense = expenses
    .filter((item) => item.type === 'Expense')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const balance = totalIncome - totalExpense;
  const incomeCount = expenses.filter((item) => item.type === 'Income').length;
  const expenseCount = expenses.filter((item) => item.type === 'Expense').length;

  return (
    <section className="summary-grid" aria-label="Financial summary">
      <div className="summary-card income">
        <div className="summary-top">
          <span className="summary-label">Total Income</span>
          <span className="summary-icon" aria-hidden="true">↑</span>
        </div>
        <strong className="summary-value">{formatCurrency(totalIncome)}</strong>
        <span className="summary-meta">
          {incomeCount} {incomeCount === 1 ? 'entry' : 'entries'}
        </span>
      </div>
      <div className="summary-card expense">
        <div className="summary-top">
          <span className="summary-label">Total Expense</span>
          <span className="summary-icon" aria-hidden="true">↓</span>
        </div>
        <strong className="summary-value">{formatCurrency(totalExpense)}</strong>
        <span className="summary-meta">
          {expenseCount} {expenseCount === 1 ? 'entry' : 'entries'}
        </span>
      </div>
      <div className={`summary-card balance ${balance < 0 ? 'negative' : ''}`}>
        <div className="summary-top">
          <span className="summary-label">Balance</span>
          <span className="summary-icon" aria-hidden="true">=</span>
        </div>
        <strong className="summary-value">{formatCurrency(balance)}</strong>
        <span className="summary-meta">
          From all {expenses.length} {expenses.length === 1 ? 'record' : 'records'}
        </span>
      </div>
    </section>
  );
}

export default SummaryCards;
