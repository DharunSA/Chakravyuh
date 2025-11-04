import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ChallengeProvider } from './context/ChallengeContext';
import ProtectedRoute from './components/ProtectedRoute';
import DevResetButton from './components/DevResetButton';
import Stage1 from './components/Stage1.jsx';
import Stage2 from './components/Stage2.jsx';
import Stage3 from './components/Stage3.jsx';
import Stage4 from './components/Stage4.jsx';
import Stage4API from './components/Stage4API.jsx';
import Stage5 from './components/Stage5.jsx';
import Stage6 from './components/Stage6.jsx';
// We will create this component later
// import Stage7 from './components/Stage7';

// Wrapper components with protection
function Stage2Wrapper() {
  return (
    <ProtectedRoute stageNumber={2}>
      <Stage2 />
    </ProtectedRoute>
  );
}

function Stage3Wrapper() {
  return (
    <ProtectedRoute stageNumber={3}>
      <Stage3 />
    </ProtectedRoute>
  );
}

function Stage4Wrapper() {
  return (
    <ProtectedRoute stageNumber={4}>
      <Stage4 />
    </ProtectedRoute>
  );
}

function Stage5Wrapper() {
  return (
    <ProtectedRoute stageNumber={5}>
      <Stage5 />
    </ProtectedRoute>
  );
}

function Stage6Wrapper() {
  return (
    <ProtectedRoute stageNumber={6}>
      <Stage6 />
    </ProtectedRoute>
  );
}

function App() {
  return (
    <ChallengeProvider>
      <div className="App">
        <DevResetButton />
        <Routes>
          {/* Stage 1 is the home page */}
          <Route path="/" element={<Stage1 />} />
          
          {/* Stage 2 - Space Stone (requires Stage 1 completion) */}
          <Route path="/stage2" element={<Stage2Wrapper />} />
          <Route path="/stage2/asgard" element={<Stage2Wrapper />} />
          
          {/* Stage 3 - Reality Stone (requires Stage 2 completion) */}
          <Route path="/stage3" element={<Stage3Wrapper />} />
          
          {/* Stage 4 - Soul Stone (requires Stage 3 completion) */}
          <Route path="/stage4" element={<Stage4Wrapper />} />
          <Route path="/stage4/api" element={<Stage4API />} />
          
          {/* Stage 5 - Time Stone (requires Stage 4 completion) */}
          <Route path="/stage5" element={<Stage5Wrapper />} />
          
          {/* Stage 6 - Mind Stone (requires Stage 5 completion) */}
          <Route path="/stage6" element={<Stage6Wrapper />} />
          
          {/* Placeholder routes for the next stages */}
          <Route path="/stage7" element={
            <ProtectedRoute stageNumber={7}>
              <div>Stage 7 (The Snap) Coming Soon...</div>
            </ProtectedRoute>
          } />

        </Routes>
      </div>
    </ChallengeProvider>
  );
}

export default App;
