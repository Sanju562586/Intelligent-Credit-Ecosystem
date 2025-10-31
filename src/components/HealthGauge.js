import React from 'react';

function HealthGauge({ score, maxScore }) {
  const percentage = (score / maxScore);
  const strokeDashoffset = 314 * (1 - percentage); // 314 is approx 2 * pi * 50

  return (
    <div className="gauge-container">
      <svg className="gauge-svg" viewBox="0 0 120 120">
        {/* Background Circle */}
        <circle
          cx="60"
          cy="60"
          r="50"
          className="gauge-bg"
        />
        {/* Foreground Circle (the score) */}
        <circle
          cx="60"
          cy="60"
          r="50"
          className="gauge-fg"
          style={{ strokeDashoffset: strokeDashoffset }}
        />
      </svg>
      <div className="gauge-text">
        <span className="gauge-score">{score}</span>
        <span className="gauge-label">Credit Score</span>
      </div>
    </div>
  );
}

export default HealthGauge;