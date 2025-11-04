import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useChallengeContext } from '../context/ChallengeContext';
import API_URL from '../config';

// Configure axios to *always* send cookies with requests
axios.defaults.withCredentials = true;

function Stage1() {
  const { progress, completeStage, getStageToken } = useChallengeContext();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [stoneValue, setStoneValue] = useState('');
  const [showBinaryHint, setShowBinaryHint] = useState(false);
  const [showMiddleFinger, setShowMiddleFinger] = useState(false);

  // To show/hide the form
  const [isComplete, setIsComplete] = useState(progress.stage1.completed);

  // Set body background for this stage
  useEffect(() => {
    document.body.className = 'stage1-bg';
    return () => {
      document.body.className = '';
    };
  }, []);

  // Load saved state on mount
  useEffect(() => {
    if (progress.stage1.completed) {
      setIsComplete(true);
      setStoneValue(progress.stage1.stoneValue);
    }
  }, [progress.stage1]);

  const handleLogin = async (e) => {
    e.preventDefault(); // Stop the form from reloading the page
    
    try {
      // Send the login attempt to our Node.js backend
      const response = await axios.post(`${API_URL}/api/stage1/login`, {
        username,
        password
      });

      // --- Login Successful ---
      const receivedStoneValue = response.data.stoneValue;
      setMessage(response.data.message);
      setStoneValue(receivedStoneValue);
      setIsError(false);
      setShowBinaryHint(false);
      setIsComplete(true); // Hide the form, show the "next stage" link
      
      // Save progress to context
      completeStage(1, receivedStoneValue);

    } catch (error) {
      // --- Login Failed ---
      if (error.response && error.response.data) {
        setMessage(error.response.data.message);
        setShowBinaryHint(error.response.data.needsBinary || false);
        setIsError(!error.response.data.needsBinary); // Don't show as error if it's the binary hint
        
        // Show middle finger popup for errors
        if (!error.response.data.needsBinary) {
          setShowMiddleFinger(true);
          setTimeout(() => setShowMiddleFinger(false), 3000);
        }
      } else {
        setMessage('Error connecting to the vault. Is the server running?');
        setIsError(true);
        setShowBinaryHint(false);
        
        // Show middle finger popup
        setShowMiddleFinger(true);
        setTimeout(() => setShowMiddleFinger(false), 3000);
      }
      setIsComplete(false);
    }
  };

  return (
    <div className="stage-container stage1">
      <div className="stage-header">
        <img src="/stones/Power_Stone_VFX.webp" alt="Power Stone" className="stone-icon power-stone-img" />
        <h1>The Power Stone</h1>
        <div className="stage-subtitle">Snap!!!</div>
      </div>

      {!isComplete && <p>Access the Galaxy's Secret Vault to retrieve the Power Stone from Xandar.</p>}

      {!isComplete ? (
        <>
          {/* --- Main Challenge Layout: Riddles + Terminal Side by Side --- */}
          <div className="challenge-layout">
            {/* --- Riddles Section --- */}
            <div className="riddles-section">
              <div className="riddle-box">
                <h3>Username Riddle:</h3>
                <p className="riddle-text">
                  "He sought balance, yet birthed chaos.<br />
                  Half alive, half gone — his symmetry divine.<br />
                  Speak the name of the one who snapped time."
                </p>
              </div>
              <div className="riddle-box">
                <h3>Password Riddle:</h3>
                <p className="riddle-text">
                  "We were the peacekeepers of the stars,<br />
                  Guardians of light in a galaxy of scars.<br />
                  We locked away the Orb — until he came." <br />
                </p>
                <div className="riddle-note">
                  <strong>Note:</strong> The password should be in lowercase without any spaces.
                </div>
              </div>
            </div>

            {/* --- The Login Form --- */}
            <div className="vault-terminal">
              <div className="terminal-header">
                <span className="terminal-title">🛡️ NOVA CORPS VAULT - TERMINAL ACCESS</span>
                <span className="terminal-status">🔴 SECURED</span>
              </div>
              <form onSubmit={handleLogin} className="stage-form">
                <div>
                  <label htmlFor="username">Username:</label>
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Solve the riddle..."
                    autoComplete="off"
                  />
                </div>
                <div>
                  <label htmlFor="password">Password:</label>
                  <input
                    type="text"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Solve the riddle..."
                    autoComplete="off"
                  />
                </div>
                <button type="submit">🚀 ACCESS VAULT</button>
              </form>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* --- Success Screen --- */}
          <div className="success-screen-compact">
            <div className="stone-video-container">
              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="stone-video"
              >
                <source src="/Power stone.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <p>Stone 1 obtained</p>
            <p>Keep this with you: <code>{stoneValue}</code></p>
            <Link to="/stage2" className="nav-link-compact">
              Next Stage →
            </Link>
          </div>
        </>
      )}

      {/* --- Message Area --- */}
      {!isComplete && message && (
        <div className={`message ${isError ? 'error' : showBinaryHint ? 'binary-hint' : 'success'}`}>
          {message}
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

export default Stage1;
