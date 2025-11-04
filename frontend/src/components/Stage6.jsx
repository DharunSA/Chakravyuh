import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useChallengeContext } from '../context/ChallengeContext';
import axios from 'axios';
import API_URL from '../config';

axios.defaults.withCredentials = true;

function Stage6() {
  const { progress, completeStage, isStageCompleted } = useChallengeContext();
  const completed = isStageCompleted(6);
  
  const [stoneValues, setStoneValues] = useState({
    power_stone: '',
    space_stone: '',
    reality_stone: '',
    time_stone: '',
    soul_stone: '',
    mind_stone: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validStones, setValidStones] = useState({});
  const [showMiddleFinger, setShowMiddleFinger] = useState(false);

  // Set body background for this stage
  useEffect(() => {
    document.body.className = 'stage6-bg';
    return () => {
      document.body.className = '';
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStoneValues({
      ...stoneValues,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${API_URL}/api/stage6/assemble`, stoneValues);
      
      if (response.data.success) {
        setValidStones(response.data.validStones || {});
        completeStage(6, response.data.stoneValue);
      }
    } catch (err) {
      if (err.response?.data?.validStones) {
        setValidStones(err.response.data.validStones);
      }
      setError(err.response?.data?.message || 'The Gauntlet rejects your assembly...');
      setShowMiddleFinger(true);
      setTimeout(() => setShowMiddleFinger(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="stage-container stage6">
      {!completed ? (
        <>
          <div className="stage-header">
            <img src="/stones/Mind_Stone_VFX.webp" alt="Mind Stone" className="stone-icon mind-stone-img" />
            <h1 className="stage-title">The Mind Stone</h1>
            <p className="stage-subtitle">Vision's Core - The Final Assembly</p>
          </div>

          <div className="mind-intro">
            <p className="mind-quote">
              "Assemble all six Infinity Stones to complete the Gauntlet."
            </p>
            <div className="cipher-hint-box">
              <p className="cipher-hint">
                <strong></strong> The Mind Stone's value is hidden in a cipher. 
                You'll need to decode the encrypted message to reveal its true form.
              </p>
            </div>
          </div>

          <div className="gauntlet-assembly">
            <h2 className="assembly-title">⚡ Assemble the Infinity Gauntlet</h2>
            
            <form onSubmit={handleSubmit} className="gauntlet-form">
              <div className="previous-stones-grid">
                <div className="stone-input-group">
                  <label htmlFor="power_stone">
                    <img src="/stones/Power_Stone_VFX.webp" alt="Power" className="stone-icon-mini" /> Power Stone
                  </label>
                  <input
                    type="text"
                    id="power_stone"
                    name="power_stone"
                    value={stoneValues.power_stone}
                    onChange={handleChange}
                    placeholder="Power Stone Value..."
                    className={validStones.power_stone === true ? 'valid' : validStones.power_stone === false ? 'invalid' : ''}
                    required
                  />
                  {validStones.power_stone === true && <span className="check-mark">✓</span>}
                </div>

                <div className="stone-input-group">
                  <label htmlFor="space_stone">
                    <img src="/stones/Space_Stone_VFX.webp" alt="Space" className="stone-icon-mini" /> Space Stone
                  </label>
                  <input
                    type="text"
                    id="space_stone"
                    name="space_stone"
                    value={stoneValues.space_stone}
                    onChange={handleChange}
                    placeholder="Space Stone Value..."
                    className={validStones.space_stone === true ? 'valid' : validStones.space_stone === false ? 'invalid' : ''}
                    required
                  />
                  {validStones.space_stone === true && <span className="check-mark">✓</span>}
                </div>

                <div className="stone-input-group">
                  <label htmlFor="reality_stone">
                    <img src="/stones/Reality_Stone_VFX.webp" alt="Reality" className="stone-icon-mini" /> Reality Stone
                  </label>
                  <input
                    type="text"
                    id="reality_stone"
                    name="reality_stone"
                    value={stoneValues.reality_stone}
                    onChange={handleChange}
                    placeholder="Reality Stone Value..."
                    className={validStones.reality_stone === true ? 'valid' : validStones.reality_stone === false ? 'invalid' : ''}
                    required
                  />
                  {validStones.reality_stone === true && <span className="check-mark">✓</span>}
                </div>

                <div className="stone-input-group">
                  <label htmlFor="soul_stone">
                    <img src="/stones/Soul_Stone_VFX.webp" alt="Soul" className="stone-icon-mini" /> Soul Stone
                  </label>
                  <input
                    type="text"
                    id="soul_stone"
                    name="soul_stone"
                    value={stoneValues.soul_stone}
                    onChange={handleChange}
                    placeholder="Soul Stone Value..."
                    className={validStones.soul_stone === true ? 'valid' : validStones.soul_stone === false ? 'invalid' : ''}
                    required
                  />
                  {validStones.soul_stone === true && <span className="check-mark">✓</span>}
                </div>

                <div className="stone-input-group">
                  <label htmlFor="time_stone">
                    <img src="/stones/Time_Stone_VFX.webp" alt="Time" className="stone-icon-mini" /> Time Stone
                  </label>
                  <input
                    type="text"
                    id="time_stone"
                    name="time_stone"
                    value={stoneValues.time_stone}
                    onChange={handleChange}
                    placeholder="Time Stone Value..."
                    className={validStones.time_stone === true ? 'valid' : validStones.time_stone === false ? 'invalid' : ''}
                    required
                  />
                  {validStones.time_stone === true && <span className="check-mark">✓</span>}
                </div>
              </div>

              <div className="mind-stone-section">
                <h3 className="mind-riddle-title">The Final Stone</h3>
                <p className="mind-riddle">"Only time can unlock the mind"</p>
                <div className="encoded-hint">
                  <code className="encoded-text">moi_ytlngril_bg_psfwpwmv</code>
                </div>
                
                <div className="stone-input-group mind-stone-input">
                  <label htmlFor="mind_stone">
                    <img src="/stones/Mind_Stone_VFX.webp" alt="Mind" className="stone-icon-mini" /> Mind Stone
                  </label>
                  <input
                    type="text"
                    id="mind_stone"
                    name="mind_stone"
                    value={stoneValues.mind_stone}
                    onChange={handleChange}
                    placeholder="Decode the final value..."
                    className={validStones.mind_stone === true ? 'valid' : validStones.mind_stone === false ? 'invalid' : ''}
                    required
                  />
                  {validStones.mind_stone === true && <span className="check-mark">✓</span>}
                </div>
              </div>

              <button type="submit" className="submit-btn gauntlet-btn" disabled={loading}>
                {loading ? 'Assembling...' : '✨ Complete the Gauntlet ✨'}
              </button>
              
              {error && <div className="error-message">{error}</div>}
            </form>
          </div>
        </>
      ) : (
        <div className="success-container mind-success">
          <h1 className="stage-title gauntlet-complete">🌟 The Infinity Gauntlet is Complete! 🌟</h1>
          
          <div className="stone-video-container">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="stone-video"
            >
              <source src="/Mind Stone.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          <div className="success-message">
            <p className="victory-quote">
              "With all six Infinity Stones, I could simply snap my fingers... 
              They would all cease to exist. I call that... mercy."
            </p>
            <p className="victory-subtext">- Thanos</p>
          </div>

          <div className="stone-value-display">
            <p className="value-label">Gauntlet Status:</p>
            <code className="stone-value">{progress.stage6?.stoneValue || 'gauntlet_complete'}</code>
          </div>

          <div className="final-message">
            <h2>Congratulations, Seeker! </h2>
            <p>You have successfully collected all six Infinity Stones and assembled the Infinity Gauntlet.</p>
            <p>The universe is now in your hands...</p>
          </div>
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

export default Stage6;
