import React, { useEffect, useState } from 'react';
import { useChallengeContext } from '../context/ChallengeContext';

function DevResetButton() {
  const { resetProgress } = useChallengeContext();
  const [showReset, setShowReset] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e) => {
      // Press Ctrl+Shift+R to toggle reset button
      if (e.ctrlKey && e.shiftKey && e.key === 'R') {
        e.preventDefault();
        setShowReset(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  if (!showReset) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      zIndex: 9999,
      background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)',
      padding: '1rem',
      borderRadius: '8px',
      boxShadow: '0 4px 15px rgba(244, 67, 54, 0.5)',
      border: '2px solid #f44336'
    }}>
      <p style={{ color: 'white', margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>
        🔧 Dev Tools
      </p>
      <button
        onClick={() => {
          if (window.confirm('Reset all progress? This cannot be undone.')) {
            resetProgress();
            alert('Progress reset! Refresh the page.');
            window.location.href = '/';
          }
        }}
        style={{
          padding: '0.5rem 1rem',
          background: '#fff',
          color: '#f44336',
          border: 'none',
          borderRadius: '4px',
          fontWeight: 'bold',
          cursor: 'pointer',
          width: '100%'
        }}
      >
        Reset Progress
      </button>
      <p style={{ 
        color: '#ffcdd2', 
        margin: '0.5rem 0 0 0', 
        fontSize: '0.75rem',
        textAlign: 'center' 
      }}>
        Ctrl+Shift+R to hide
      </p>
    </div>
  );
}

export default DevResetButton;
