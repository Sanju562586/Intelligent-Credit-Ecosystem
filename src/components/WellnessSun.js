import React from 'react';

function WellnessSun({ score, maxScore }) {
  // Calculate size & opacity based on score.
  // Example: Size ranges from 80px to 120px.
  const scorePercentage = score / maxScore;
  const sunSize = 80 + (scorePercentage * 40);
  
  // Opacity for the "glow" effect, from 0.4 to 1.0
  const sunOpacity = 0.4 + (scorePercentage * 0.6);

  // Dynamic styles for the sun and its glow
  const sunStyle = {
    width: `${sunSize}px`,
    height: `${sunSize}px`,
    backgroundColor: 'var(--blue)', // Use the vibrant blue
  };

  const glowStyle = {
    // The glow's size and opacity are linked to the score
    boxShadow: `0 0 ${sunSize * 0.7}px ${sunSize * 0.3}px rgba(10, 132, 255, ${sunOpacity * 0.5})`,
    opacity: sunOpacity,
  };

  return (
    <div className="wellness-sun-container">
      <div className="wellness-sun-glow" style={glowStyle} />
      <div className="wellness-sun" style={sunStyle}>
        <span className="sun-score">{score}</span>
        <span className="sun-label">Score</span>
      </div>
    </div>
  );
}

export default WellnessSun;