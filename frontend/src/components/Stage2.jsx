import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useChallengeContext } from '../context/ChallengeContext';

function Stage2() {
  const location = useLocation();
  const { progress, completeStage, isStageCompleted } = useChallengeContext();
  
  const stoneValue = 'tesseract_taken';
  const [isSolved, setIsSolved] = useState(false);
  
  // Check if user reached /stage2/asgard
  const hasCorrectPath = location.pathname === '/stage2/asgard';

  // Set body background for this stage
  useEffect(() => {
    document.body.className = 'stage2-bg';
    return () => {
      document.body.className = '';
    };
  }, []);

  // Load saved state on mount
  useEffect(() => {
    if (isStageCompleted(2)) {
      setIsSolved(true);
    } else if (hasCorrectPath && !isStageCompleted(2)) {
      // User found the correct path, mark as solved
      setIsSolved(true);
      completeStage(2, stoneValue);
    }
  }, [hasCorrectPath, isStageCompleted, completeStage, stoneValue]);

  return (
    <div className="stage-container stage2">
      <div className="stage-header">
        <img src="/stones/Space_Stone_VFX.webp" alt="Space Stone" className="stone-icon space-stone-img" />
        <h1>The Space Stone</h1>
        <div className="stage-subtitle">Teleport!!!</div>
      </div>

      {!isSolved ? (
        <>
          <p>Find the hidden realm to retrieve the Space Stone.</p>

          <div className="riddle-container">
            <div className="riddle-box space-riddle">
              <h3>🔵 Realm Riddle:</h3>
              <p className="riddle-text">
Beyond the stars and thunder lies the gods’ home.<br/>
 Whisper its name in your path to proceed.
              </p>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* --- Success Screen --- */}
          <div className="success-screen-compact space-success">
            <div className="stone-video-container">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="stone-video"
              >
                <source src="/Space Stone.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <p>Stone 2 obtained</p>
            <p>Keep this with you: <code>{stoneValue}</code></p>
            <Link to="/stage3" className="nav-link-compact">
              Next Stage →
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Stage2;
