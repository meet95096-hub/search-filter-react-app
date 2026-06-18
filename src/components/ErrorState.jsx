import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import './ErrorState.css';

/**
 * Renders a premium error handling view with action trigger.
 * @param {string} error - The error message.
 * @param {function} onRetry - Refetch callback trigger.
 */
export const ErrorState = ({ error, onRetry }) => {
  return (
    <div className="error-container glass animate-slide-up">
      <div className="error-icon-wrapper">
        <AlertTriangle className="error-icon" size={48} />
      </div>
      <h2 className="error-title">Oops! Something went wrong</h2>
      <p className="error-msg">{error || 'Unable to load products. Please check your connection.'}</p>
      <button className="btn btn-primary btn-retry" onClick={onRetry}>
        <RefreshCw size={16} />
        Try Again
      </button>
    </div>
  );
};

export default ErrorState;
