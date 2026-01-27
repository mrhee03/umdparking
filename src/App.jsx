// src/App.jsx
import React from 'react';
import CampusMap from './components/CampusMap'; // Import your new component

function App() {
  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column' }}>
      {/* Header / Controls will go here later */}
      
      {/* Map Container */}
      <div style={{ flex: 1 }}>
        <CampusMap />
      </div>
    </div>
  );
}

export default App;