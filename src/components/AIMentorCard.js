import React from 'react';
import { useDynamicTip } from '../hooks/useDynamicTip';

function AIMentorCard() {
  const { tip, loading } = useDynamicTip();

  return (
    <div className="ai-mentor-card">
      {loading ? (
        <div className="loading-spinner"></div>
      ) : (
        <>
          <span className="ai-tip-icon">💡</span>
          <p className="ai-tip-text">{tip}</p>
        </>
      )}
      <button className="ai-ask-button">Ask a question</button>
    </div>
  );
}

export default AIMentorCard;