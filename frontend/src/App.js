import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Stage1 from './components/Stage1.jsx';
import Stage2 from './components/Stage2.jsx';
// We will create these components later
// import Stage3 from './components/Stage3';
// import Stage4 from './components/Stage4';
// import Stage5 from './components/Stage5';
// import Stage6 from './components/Stage6';
// import Stage7 from './components/Stage7';

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Stage 1 is the home page */}
        <Route path="/" element={<Stage1 />} />
        
        {/* Stage 2 - Space Stone */}
        <Route path="/stage2" element={<Stage2 />} />
        <Route path="/stage2/asgard" element={<Stage2 />} />
        
        {/* Placeholder routes for the next stages */}
        <Route path="/stage3" element={<div>Stage 3 (Reality Stone) Coming Soon...</div>} />
        <Route path="/stage4" element={<div>Stage 4 (Soul Stone) Coming Soon...</div>} />
        <Route path="/stage5" element={<div>Stage 5 (Time Stone) Coming Soon...</div>} />
        <Route path="/stage6" element={<div>Stage 6 (Mind Stone) Coming Soon...</div>} />
        <Route path="/stage7" element={<div>Stage 7 (The Snap) Coming Soon...</div>} />

      </Routes>
    </div>
  );
}

export default App;
