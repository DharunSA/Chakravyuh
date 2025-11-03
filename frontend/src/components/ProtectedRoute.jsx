import React from 'react';
import { Navigate } from 'react-router-dom';
import { useChallengeContext } from '../context/ChallengeContext';

function ProtectedRoute({ children, stageNumber }) {
  const { canAccessStage, progress } = useChallengeContext();

  // ============================================
  // 🚧 DEVELOPMENT MODE - PROTECTION DISABLED 🚧
  // ============================================
  // Comment out the return below to enable protection
  return children;
  
  // ============================================
  // PRODUCTION CODE (Currently disabled)
  // ============================================
  
  // Check if user can access this stage
  if (!canAccessStage(stageNumber)) {
    // Find the last accessible stage
    let redirectPath = '/';
    
    // Check which stages are completed and redirect to the next available one
    if (progress.stage2?.completed) {
      redirectPath = '/stage3';
    } else if (progress.stage1?.completed) {
      redirectPath = '/stage2';
    }
    
    // Redirect to the appropriate stage
    return (
      <div className="stage-container" style={{ 
        textAlign: 'center', 
        padding: '3rem',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        borderRadius: '12px',
        border: '2px solid #f44336',
        maxWidth: '600px',
        margin: '2rem auto'
      }}>
        <h1 style={{ color: '#f44336' }}>⚠️ Access Denied</h1>
        <p style={{ fontSize: '1.2rem', margin: '1.5rem 0' }}>
          You need to complete Stage {stageNumber - 1} first.
        </p>
        <p style={{ color: '#888' }}>
          Complete the previous challenge to unlock this stage.
        </p>
        <a href={redirectPath} style={{
          display: 'inline-block',
          marginTop: '1.5rem',
          padding: '0.75rem 1.5rem',
          background: 'linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%)',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '4px',
          fontWeight: 'bold'
        }}>
          ← Return to Stage {stageNumber - 1}
        </a>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;
