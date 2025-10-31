import React, { useState } from 'react';
import WellnessSun from '../components/WellnessSun';
import SpendingGalaxy from '../components/SpendingGalaxy';
import CreditScoreBlocks from '../components/CreditScoreBlocks';

function DashboardPage() {
  // --- Mock Data for the Prototype ---
  const [userData] = useState({
    creditScore: 720, // Your ML model's output (e.g., out of 900)
    savings: 15000,
    monthlySpending: 8500,
    aiInsight: "Your spending on 'Food' was 20% higher this week.",
    expenseCategories: [
      { id: 'food', label: 'Food', amount: 3500, icon: '/assets/food-icon.png' },
      { id: 'transport', label: 'Transport', amount: 1500, icon: '/assets/transport-icon.png' },
      { id: 'bills', label: 'Bills', amount: 2500, icon: null },
      { id: 'shopping', label: 'Shopping', amount: 1000, icon: null },
    ],
    creditFactors: {
      paymentHistory: 'Good',
      savingsRate: 'Excellent',
      incomeStability: 'Medium',
    }
  });

  // Calculate sun properties based on data
  // These are simple calculations; you can make them more complex.
  const sunSize = 150 + (userData.creditScore / 900) * 150; // Size from 150px to 300px
  const sunOpacity = 0.5 + (userData.savings / 30000); // Opacity from 0.5 to 1.0

  return (
    <div className="dashboard-container">
      
      <div className="dashboard-section-top">
        <WellnessSun 
          size={sunSize} 
          opacity={sunOpacity} 
          creditScore={userData.creditScore} 
        />
        <p className="ai-insight">{userData.aiInsight}</p>
        <div className="quick-actions">
          <button className="action-btn">+ Add Expense</button>
          <button className="action-btn">+ Add Income</button>
        </div>
      </div>

      <div className="dashboard-section">
        <h3>Your Spending Galaxy</h3>
        <SpendingGalaxy categories={userData.expenseCategories} />
      </div>

      <div className="dashboard-section">
        <h3>Your Credit Score</h3>
        <CreditScoreBlocks factors={userData.creditFactors} />
      </div>
      
    </div>
  );
}

export default DashboardPage;