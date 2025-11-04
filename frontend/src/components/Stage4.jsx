import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useChallengeContext } from '../context/ChallengeContext';
import axios from 'axios';
import API_URL from '../config';

axios.defaults.withCredentials = true;

function Stage4() {
  const { progress, completeStage, isStageCompleted } = useChallengeContext();
  const completed = isStageCompleted(4);
  
  const [formData, setFormData] = useState({
    payload: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showMiddleFinger, setShowMiddleFinger] = useState(false);

  // Set body background for this stage
  useEffect(() => {
    document.body.className = 'stage4-bg';
    return () => {
      document.body.className = '';
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = JSON.parse(formData.payload);
      const response = await axios.post(`${API_URL}/api/stage4/sacrifice`, payload);
      
      if (response.data.success) {
        completeStage(4, response.data.stone);
      }
    } catch (err) {
      if (err instanceof SyntaxError) {
        setError('Invalid JSON format. Please check your payload.');
      } else {
        setError(err.response?.data?.message || 'The altar rejects your offering...');
      }
      setShowMiddleFinger(true);
      setTimeout(() => setShowMiddleFinger(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="stage-container stage4">
      {!completed ? (
        <>
          <div className="stage-header">
            <img src="/stones/Soul_Stone_VFX.webp" alt="Soul Stone" className="stone-icon soul-stone-img" />
            <h1 className="stage-title">The Soul Stone</h1>
            <p className="stage-subtitle">Vormir - The Altar of Sacrifice</p>
          </div>

          <div className="guardian-speech">
            <p className="speech-quote">
              "Welcome, seeker. I am the keeper of the Soul Stone."
            </p>
          </div>

          <div className="soul-grid">
            <div className="riddles-column">
              <div className="soul-riddle">
                <h3>Companion's Name</h3>
                <p className="riddle-text">Who fell from the cliff on Vormir?</p>
                <p className="hint-text"><em>The price of the stone was paid in blood.</em></p>
              </div>

              <div className="soul-riddle">
                <h3>Sacrifice Key</h3>
                <p className="riddle-text">The guardian's law, hidden in layers:</p>
                <div className="encoded-string">
                  WW91IHRob3VnaHQgSSB3aWxsIGdpdmUgeW91IHRoZSBrZXkgdGhpcyBlYXNpbHk/IEhlbGwgTmFoISEhIApZb3UgR290dGEgZGVjb2RlIHRoaXMgdG9vOiBTR1Z5WlNCcGN5QjViM1Z5SUhOaFkzSnBabWxqWlNCclpYazZJSE52ZFd4ZlptOXlYMkZmYzI5MWJBPT0=
                </div>
                <p className="hint-text"><em>Only the worthy shall decode the ancient text.</em></p>
              </div>
            </div>

            <div className="api-column">
              <div className="api-info-box">
                <h3>Altar API</h3>
                <p className="api-description">Submit your offering via the altar's endpoint.</p>
                <Link to="/stage4/api" className="api-docs-link">API Documentation</Link>
              </div>

              <div className="altar-form-box">
                <h3>Submit Offering</h3>
                <form onSubmit={handleSubmit} className="altar-form">
                  <div className="form-group">
                    <label htmlFor="payload">Payload (JSON):</label>
                    <textarea
                      id="payload"
                      name="payload"
                      value={formData.payload}
                      onChange={handleChange}
                      placeholder={`{
  "companion_name": "???",
  "sacrifice_key": "???"
}`}
                      rows="5"
                      required
                    />
                  </div>
                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Offering...' : 'Submit'}
                  </button>
                  {error && <div className="error-message">{error}</div>}
                </form>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="success-container soul-success">
          <h1 className="stage-title">Soul Stone Acquired!</h1>
          <div className="stone-video-container">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="stone-video"
            >
              <source src="/Soul Stone.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="success-message">
            <p>"The Soul Stone is yours. The sacrifice has been accepted."</p>
          </div>
          <div className="stone-value-display">
            <p className="value-label">Keep this with you:</p>
            <code className="stone-value">{progress.stage4?.stoneValue || 'vormir_sacrifice'}</code>
          </div>
          <Link to="/stage5" className="nav-link">Continue to Stage 5</Link>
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

export default Stage4;
