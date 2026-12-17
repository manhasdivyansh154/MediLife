import React from 'react';
import './common.css';

export const StatCard = ({ title, value, subtext, icon: Icon, theme = 'mint' }) => {
  return (
    <div className="stat-card glass-panel">
      {Icon && (
        <div className={`stat-icon-wrapper ${theme}`}>
          <Icon size={24} />
        </div>
      )}
      <div className="stat-content">
        <span className="stat-value">{value}</span>
        <span className="stat-label">{title}</span>
        {subtext && <span className="stat-subtext">{subtext}</span>}
      </div>
    </div>
  );
};
