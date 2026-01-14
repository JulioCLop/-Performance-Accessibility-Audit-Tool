import React, { useState } from 'react';
import './Audit.css';
import { runAccessibilityAudit } from '../utils/accessibilityAudit';

const AccessibilityAudit = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleAudit = async () => {
    if (!url.trim()) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      // Simulate audit process
      await new Promise(resolve => setTimeout(resolve, 2000));
      const auditResults = runAccessibilityAudit(url);
      setResults(auditResults);
    } catch (err) {
      setError('Failed to run audit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="audit-container">
      <div className="audit-input-section">
        <h2 className="audit-section-title">Run Accessibility Audit</h2>
        <div className="input-group">
          <input
            type="url"
            className="url-input"
            placeholder="Enter URL to audit (e.g., https://example.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAudit()}
            aria-label="URL to audit"
          />
          <button
            className="audit-button"
            onClick={handleAudit}
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? 'Auditing...' : 'Run Audit'}
          </button>
        </div>
        {error && <div className="error-message" role="alert">{error}</div>}
      </div>

      {results && (
        <div className="audit-results">
          <div className="results-header">
            <h2>Accessibility Audit Results</h2>
            <div className="score-badge" data-score={results.scoreCategory}>
              Score: {results.overallScore}/100
            </div>
          </div>

          <div className="metrics-grid">
            {results.metrics.map((metric, index) => (
              <div key={index} className="metric-card">
                <div className="metric-header">
                  <span className="metric-name">{metric.name}</span>
                  <span className={`metric-value ${metric.status}`}>
                    {metric.value}
                  </span>
                </div>
                <div className="metric-description">{metric.description}</div>
              </div>
            ))}
          </div>

          <div className="fixes-section">
            <h3 className="fixes-title">Actionable Fixes</h3>
            <div className="fixes-list">
              {results.fixes.map((fix, index) => (
                <div key={index} className="fix-card">
                  <div className="fix-header">
                    <span className={`fix-priority ${fix.priority}`}>
                      {fix.priority.toUpperCase()}
                    </span>
                    <span className="fix-impact">
                      Impact: {fix.impact}
                    </span>
                  </div>
                  <h4 className="fix-title">{fix.title}</h4>
                  <p className="fix-description">{fix.description}</p>
                  <div className="fix-action">
                    <strong>Action:</strong> {fix.action}
                  </div>
                  {fix.codeExample && (
                    <pre className="fix-code">
                      <code>{fix.codeExample}</code>
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessibilityAudit;
