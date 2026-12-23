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
    <section className="kpi-grid" aria-label="Financial summary">
      <div className="kpi-card">
        <span className="kpi-label">Total Income</span>
        <strong className="kpi-value is-income">{formatCurrency(totalIncome)}</strong>
        <span className="kpi-note">
          {incomeCount} {incomeCount === 1 ? 'transaction' : 'transactions'}
        </span>
      </div>

      <div className="kpi-card">
        <span className="kpi-label">Total Expense</span>
        <strong className="kpi-value is-expense">{formatCurrency(totalExpense)}</strong>
        <span className="kpi-note">
          {expenseCount} {expenseCount === 1 ? 'transaction' : 'transactions'}
        </span>
      </div>

      <div className="kpi-card">
        <span className="kpi-label">Net Balance</span>
        <strong className={`kpi-value ${balance < 0 ? 'is-expense' : ''}`}>
          {formatCurrency(balance)}
        </strong>
        <span className="kpi-note">
          {totalIncome > 0 ? `${savingsRate}% retained` : `${expenses.length} total records`}
        </span>
      </div>
    </section>
  );
}

export default SummaryCards;
