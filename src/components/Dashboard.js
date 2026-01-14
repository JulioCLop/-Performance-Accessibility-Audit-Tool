import React, { useState } from 'react';
import './Dashboard.css';
import PerformanceAudit from './PerformanceAudit';
import AccessibilityAudit from './AccessibilityAudit';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('performance');

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1 className="dashboard-title">
          Performance + Accessibility Audit Tool
        </h1>
        <p className="dashboard-subtitle">
          Engineering maturity • Reporting UI
        </p>
      </header>

      <div className="dashboard-tabs">
        <button
          className={`tab-button ${activeTab === 'performance' ? 'active' : ''}`}
          onClick={() => setActiveTab('performance')}
          aria-selected={activeTab === 'performance'}
          role="tab"
        >
          Performance
        </button>
        <button
          className={`tab-button ${activeTab === 'accessibility' ? 'active' : ''}`}
          onClick={() => setActiveTab('accessibility')}
          aria-selected={activeTab === 'accessibility'}
          role="tab"
        >
          Accessibility
        </button>
      </div>

      <div className="dashboard-content" role="tabpanel">
        {activeTab === 'performance' && <PerformanceAudit />}
        {activeTab === 'accessibility' && <AccessibilityAudit />}
      </div>
    </div>
  );
};

export default Dashboard;
