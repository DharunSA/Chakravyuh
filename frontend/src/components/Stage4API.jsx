import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

function Stage4API() {
  // Set body background for this stage
  useEffect(() => {
    document.body.className = 'stage4-bg';
    return () => {
      document.body.className = '';
    };
  }, []);

  return (
    <div className="stage-container stage4">
      <div className="stage-header">
        <h1 className="stage-title">Soul Stone API Documentation</h1>
        <p className="stage-subtitle">Vormir Altar Endpoint</p>
      </div>

      <div className="api-docs-page">
        <Link to="/stage4" className="back-link">← Back</Link>

        <div className="api-section-compact">
          <h3>Request Body</h3>
          <pre className="json-block">{`{
  "companion_name": "string",
  "sacrifice_key": "string"
}`}</pre>
        </div>

        <div className="api-section-compact">
          <h3>Success Response (200 OK)</h3>
          <pre className="json-block success-json">{`{
  "success": true,
  "message": "The Soul Stone is yours. The sacrifice has been accepted.",
  "keep this with you": "vormir_sacrifice"
}`}</pre>
        </div>

        <div className="api-section-compact">
          <h3>Error Response (400 Bad Request)</h3>
          <pre className="json-block error-json">{`{
  "success": false,
  "message": "The altar rejects your offering. The sacrifice is not worthy."
}`}</pre>
        </div>
      </div>
    </div>
  );
}

export default Stage4API;