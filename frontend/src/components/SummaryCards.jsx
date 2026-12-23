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
  const savingsRate =
    totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  return (
    <section className="summary-grid" aria-label="Financial summary">
      <div className="summary-card income">
        <div className="summary-top">
          <span className="summary-label">Total Income</span>
          <span className="summary-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
          </span>
        </div>
        <strong className="summary-value">{formatCurrency(totalIncome)}</strong>
        <div className="summary-footer">
          <span className="summary-chip chip-income">
            {incomeCount} {incomeCount === 1 ? 'credit' : 'credits'}
          </span>
          <span className="summary-meta">All-time recorded</span>
        </div>
      </div>

      <div className="summary-card expense">
        <div className="summary-top">
          <span className="summary-label">Total Expense</span>
          <span className="summary-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
              <polyline points="17 18 23 18 23 12" />
            </svg>
          </span>
        </div>
        <strong className="summary-value">{formatCurrency(totalExpense)}</strong>
        <div className="summary-footer">
          <span className="summary-chip chip-expense">
            {expenseCount} {expenseCount === 1 ? 'debit' : 'debits'}
          </span>
          <span className="summary-meta">All-time recorded</span>
        </div>
      </div>

      <div className={`summary-card balance ${balance < 0 ? 'negative' : ''}`}>
        <div className="summary-top">
          <span className="summary-label">Net Balance</span>
          <span className="summary-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </span>
        </div>
        <strong className="summary-value">{formatCurrency(balance)}</strong>
        <div className="summary-footer">
          <span className={`summary-chip ${balance < 0 ? 'chip-expense' : 'chip-primary'}`}>
            {savingsRate}% saved
          </span>
          <span className="summary-meta">From all {expenses.length} records</span>
        </div>
      </div>
    </section>
  );
}

export default SummaryCards;
