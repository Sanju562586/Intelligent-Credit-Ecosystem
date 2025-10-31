import React from 'react';

function CashFlowChart({ income, expenses }) {
  const maxVal = Math.max(income, expenses, 1000);
  const incomeHeight = (income / maxVal) * 100;
  const expenseHeight = (expenses / maxVal) * 100;

  return (
    <div className="cash-flow-container">
      <div className="bar-group">
        <div className="bar-wrapper">
          <div 
            className="bar income-bar" 
            style={{ height: `${incomeHeight}%` }} 
          />
        </div>
        <label>Income</label>
        <span>₹{income.toLocaleString()}</span>
      </div>
      <div className="bar-group">
        <div className="bar-wrapper">
          <div 
            className="bar expense-bar" 
            style={{ height: `${expenseHeight}%` }} 
          />
        </div>
        <label>Expenses</label>
        <span>₹{expenses.toLocaleString()}</span>
      </div>
    </div>
  );
}

export default CashFlowChart;