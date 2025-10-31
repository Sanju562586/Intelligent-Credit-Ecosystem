import React from 'react';

// This component maps an array of categories to "planets"
// The size of the planet is based on the 'amount'
// The position is hardcoded for this prototype, but could be randomized

function SpendingGalaxy({ categories }) {

  // Helper to calculate planet size.
  // We use Math.log to make differences less extreme.
  const calculateSize = (amount) => {
    return 30 + Math.log(amount) * 5; // Base size 30px, scales with log
  };

  // Simple positioning for the prototype
  const positions = [
    { top: '20%', left: '15%' },
    { top: '50%', left: '30%' },
    { top: '30%', left: '60%' },
    { top: '65%', left: '75%' },
  ];

  return (
    <div className="spending-galaxy-container">
      {categories.map((cat, index) => {
        const size = calculateSize(cat.amount);
        const style = {
          width: `${size}px`,
          height: `${size}px`,
          top: positions[index % positions.length].top,
          left: positions[index % positions.length].left,
        };

        return (
          <div 
            key={cat.id} 
            className="planet" 
            style={style}
            onClick={() => alert(`You spent ₹${cat.amount} on ${cat.label}`)}
          >
            {/* You could use cat.icon here */}
            <span>{cat.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default SpendingGalaxy;