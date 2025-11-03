import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useChallengeContext } from '../context/ChallengeContext';

function Stage3() {
  const { progress, completeStage } = useChallengeContext();
  
  const [isSolved, setIsSolved] = useState(progress.stage3.completed);
  const [secretCode, setSecretCode] = useState('');
  const [error, setError] = useState('');
  const stoneValue = "knowhere_illusion";

  // Set body background for this stage
  useEffect(() => {
    document.body.className = 'stage3-bg';
    return () => {
      document.body.className = '';
    };
  }, []);

  // Load saved state on mount
  useEffect(() => {
    if (progress.stage3.completed) {
      setIsSolved(true);
    }
  }, [progress.stage3]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (secretCode.trim() === stoneValue) {
      setIsSolved(true);
      setError('');
      completeStage(3, stoneValue);
    } else {
      setError('❌ Incorrect secret! The reality you seek lies elsewhere...');
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/reality_source.txt';
    link.download = 'reality_source.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="stage-container stage3">
      <div className="stage-header">
        <img src="/stones/Reality_Stone_VFX.webp" alt="Reality Stone" className="stone-icon reality-stone-img" />
        <h1>The Reality Stone</h1>
        <div className="stage-subtitle">Illusion!!!</div>
      </div>

      {!isSolved ? (
        <>
          <p>Uncover the hidden truth within the Reality Stone's source.</p>

          <div className="riddle-container">
            <div className="riddle-box reality-riddle">
              <h3>🔴 Reality Riddle:</h3>
              <p className="riddle-text">
                "Some truths aren't easy to crack - they're lost in text alike.<br />
                The Mad Titan painted the stars red with deceit.<br />
                He forged a dream so real, even gods bowed to it.<br />
                Yet one promise pierced through falsehood - 'I love you 3000.'<br />
                There lies the point where love rewrites reality."
              </p>
            </div>
          </div>

          <div className="source-file-link">
            <button onClick={handleDownload} type="button" className="download-button reality-download">
              ⬇️ Download the file and uncover the truth
            </button>
          </div>

          <form onSubmit={handleSubmit} className="verify-section">
            <input
              type="text"
              value={secretCode}
              onChange={(e) => setSecretCode(e.target.value)}
              placeholder="Enter the secret from the source..."
              className="secret-input reality-input"
            />
            <button type="submit" className="verify-button reality-verify">
              Verify Secret
            </button>
          </form>

          {error && <div className="error-message reality-error">{error}</div>}
        </>
      ) : (
        <>
          {/* --- Success Screen --- */}
          <div className="success-screen-compact reality-success">
            <p>Stone 3 obtained</p>
            <p>Keep this with you: <code>{stoneValue}</code></p>
            <Link to="/stage4" className="nav-link-compact">
              Next Stage →
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Stage3;
