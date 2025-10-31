import React from 'react';

// Helper to get a color class based on the factor's rating
const getBlockStatusClass = (status) => {
  if (status === 'Excellent') return 'status-excellent';
  if (status === 'Good') return 'status-good';
  if (status === 'Medium') return 'status-medium';
  return 'status-poor';
};

function CreditScoreBlocks({ factors }) {
  return (
    <div className="credit-blocks-container">
      <div className={`credit-block ${getBlockStatusClass(factors.paymentHistory)}`}>
        <h4>Payment History</h4>
        <span>{factors.paymentHistory}</span>
      </div>
      <div className={`credit-block ${getBlockStatusClass(factors.savingsRate)}`}>
        <h4>Savings Rate</h4>
        <span>{factors.savingsRate}</span>
      </div>
      <div className={`credit-block ${getBlockStatusClass(factors.incomeStability)}`}>
        <h4>Income Stability</h4>
        <span>{factors.incomeStability}</span>
      </div>
    </div>
  );
}

export default CreditScoreBlocks;