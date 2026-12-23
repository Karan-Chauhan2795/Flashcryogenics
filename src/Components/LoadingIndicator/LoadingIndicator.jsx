import React from 'react';
import './LoadingIndicator.css';

function LoadingIndicator({ size = 'medium', color = 'primary' }) {
  const sizeClass = `loading-indicator-${size}`;
  const colorClass = `loading-indicator-${color}`;
  
  return (
    <div className={`loading-indicator ${sizeClass} ${colorClass}`}>
      <div className="dot"></div>
      <div className="dot"></div>
      <div className="dot"></div>
    </div>
  );
}

export default LoadingIndicator;