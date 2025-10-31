import React from 'react';
import './App.css';

// Import our new components
import WellnessSun from './components/WellnessSun';
import QuickActions from './components/QuickActions';

// Import the existing ones
import CashFlowChart from './components/CashFlowChart';
import SpendingDonut from './components/SpendingDonut';

// Mock data for the vibrant prototype
const mockData = {
  creditScore: 780,
  maxScore: 900,
  income: 25000,
  expenses: 17500,
  categories: [
    { name: 'Food', value: 4000, color: '#FF9500' },
    { name: 'Bills', value: 6500, color: '#0A84FF' },
    { name: 'Transport', value: 3000, color: '#FF2D55' },
    { name: 'Savings', value: 4000, color: '#34C759' },
  ],
};

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        {/* We add the WellnessSun right into the header */}
        <WellnessSun
          score={mockData.creditScore}
          maxScore={mockData.maxScore}
        />
        <div className="header-text">
          <h2>Hello, Priya!</h2>
          <p>Your financial outlook is strong today.</p>
        </div>
      </header>

      {/* The horizontal scroller remains */}
      <div className="dashboard-scroll-container">
        
        {/* Panel 1: Quick Actions (NEW) */}
        <div className="dashboard-panel panel-medium">
          <h3>Quick Actions</h3>
          <QuickActions />
        </div>

        {/* Panel 2: Income vs. Expense */}
        <div className="dashboard-panel">
          <h3>Cash Flow</h3>
          <CashFlowChart
            income={mockData.income}
            expenses={mockData.expenses}
          />
        </div>

        {/* Panel 3: Spending Donut */}
        <div className="dashboard-panel">
          <h3>Spending Snapshot</h3>
          <SpendingDonut data={mockData.categories} />
        </div>

      </div>
    </div>
  );
}

export default App;