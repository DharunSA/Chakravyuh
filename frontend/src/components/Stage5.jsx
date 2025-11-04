import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useChallengeContext } from '../context/ChallengeContext';
import axios from 'axios';
import API_URL from '../config';

axios.defaults.withCredentials = true;

function Stage5() {
  const { progress, completeStage, isStageCompleted } = useChallengeContext();
  const completed = isStageCompleted(5);
  
  const [timeKey, setTimeKey] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showMiddleFinger, setShowMiddleFinger] = useState(false);

  // Set body background for this stage
  useEffect(() => {
    document.body.className = 'stage5-bg';
    return () => {
      document.body.className = '';
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API_URL}/api/stage5/time`, {
        time_key: timeKey
      });
      
      if (response.data.success) {
        completeStage(5, response.data.stoneValue);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'The Time Stone slips through your fingers...');
      setShowMiddleFinger(true);
      setTimeout(() => setShowMiddleFinger(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="stage-container stage5">
      {!completed ? (
        <>
          <div className="stage-header">
            <img src="/stones/Time_Stone_VFX.webp" alt="Time Stone" className="stone-icon time-stone-img" />
            <h1 className="stage-title">The Time Stone</h1>
            <p className="stage-subtitle">The Eye of Agamotto - Repository of Time</p>
          </div>

          <div className="time-riddle-container">
            <div className="time-riddle">
              <h3>Dr. Strange's Riddle</h3>
              <div className="riddle-text">
                <p>The present is stable. The HEAD is clean.</p>
                <p>But the value you seek is in a past you haven't seen.</p>
                <p><br /></p>
                <p>I saw 14,000,605 futures, but the bargain was made then.</p>
                <p>Look back through the past and find the change that saved a friend.</p>
              </div>
            </div>

            <div className="github-repo-box">
              <h3>The Ancient Repository</h3>
              <p className="repo-description">The secrets lie within the history of time itself.</p>
              <a 
                href="https://github.com/shyxmz/The-Time-Stone" 
                target="_blank" 
                rel="noopener noreferrer"
                className="repo-link"
              >
                Open The Time Stone Repository
              </a>
              <p className="hint-text"><em>Search through the timelines to uncover the hidden message.</em></p>
            </div>
          </div>

          <div className="time-form-container">
            <h3>Submit the Time Message</h3>
            <form onSubmit={handleSubmit} className="time-form">
              <div className="form-group">
                <label htmlFor="timeKey">Time message</label>
                <input
                  type="text"
                  id="timeKey"
                  name="timeKey"
                  value={timeKey}
                  onChange={(e) => setTimeKey(e.target.value)}
                  placeholder="Enter the message from the past..."
                  required
                />
              </div>
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Traversing Time...' : 'Submit Key'}
              </button>
              {error && <div className="error-message">{error}</div>}
            </form>
          </div>
        </>
      ) : (
        <div className="success-container time-success">
          <h1 className="stage-title">Time Stone Acquired! 🟢</h1>
          <div className="stone-video-container">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="stone-video"
            >
              <source src="/Time Stone.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="success-message">
            <p>"The Eye of Agamotto is yours. You have mastered the flow of time."</p>
          </div>
          <div className="stone-value-display">
            <p className="value-label">Stone Value:</p>
            <code className="stone-value">{progress.stage5?.stoneValue || 'time_mastered'}</code>
          </div>
          <div className="extra-hint-box">
            <p className="hint-label">Trust me, you'll need this too in your journey!</p>
            <code className="hint-value">thestrangestone</code>
          </div>
          <Link to="/stage6" className="nav-link">Continue to Stage 6</Link>
        </div>
      )}

      {/* Middle Finger Popup */}
      {showMiddleFinger && (
        <div className="middle-finger-popup">
          <img src="/Middle finger.jpeg" alt="Wrong Answer" />
        </div>
      )}
    </div>
  );
}

export default Stage5;
