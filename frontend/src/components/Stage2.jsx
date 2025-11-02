import React from 'react';
import { useLocation } from 'react-router-dom';

function Stage2() {
  const location = useLocation();
  const isSolved = location.pathname === '/stage2/asgard';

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
              <h3>Realm Riddle:</h3>
              <p className="riddle-text">
                "Walk the path of the gods' realm,<br />
                where the blue stone once opened the stars."
              </p>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* --- Success Screen --- */}
          <div className="success-screen-compact space-success">
            <p>Stone 2 obtained</p>
            <p>Keep this with you: <code>tesseract_taken</code></p>
          </div>
        </>
      )}
    </div>
  );
}

export default Stage2;
