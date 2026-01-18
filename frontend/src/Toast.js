// Toast.js
// Simple toast notification component for error messages

import { useState, useEffect } from 'react';

export const Toast = ({ message, type = 'error', duration = 6000, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  if (!isVisible || !message) return null;

  return (
    <div className={`vs-toast vs-toast--${type}`} role="alert">
      <div className="vs-toast__content">
        <span className="vs-toast__icon">{type === 'error' ? '⚠️' : 'ℹ️'}</span>
        <span className="vs-toast__message">{message}</span>
      </div>
      <button
        className="vs-toast__close"
        onClick={() => {
          setIsVisible(false);
          onClose?.();
        }}
        aria-label="Close"
      >
        ×
      </button>
    </div>
  );
};
