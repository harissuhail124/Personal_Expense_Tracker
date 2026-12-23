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

  return (
    <section className="summary-grid" aria-label="Financial summary">
      <div className="summary-card income">
        <span className="summary-label">Total Income</span>
        <strong className="summary-value">{formatCurrency(totalIncome)}</strong>
      </div>
      <div className="summary-card expense">
        <span className="summary-label">Total Expense</span>
        <strong className="summary-value">{formatCurrency(totalExpense)}</strong>
      </div>
      <div className={`summary-card balance ${balance < 0 ? 'negative' : ''}`}>
        <span className="summary-label">Balance</span>
        <strong className="summary-value">{formatCurrency(balance)}</strong>
      </div>
    </section>
  );
}

export default SummaryCards;
