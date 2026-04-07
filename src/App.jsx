import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Dashboard from './pages/Dashboard';
import GPSMap from './pages/GPSMap';
import Heatmap from './pages/Heatmap';
import Messages from './pages/Messages';

function App() {
  return (
    <BrowserRouter>
      <div className="content-area">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/gps" element={<GPSMap />} />
          <Route path="/heatmap" element={<Heatmap />} />
          <Route path="/messages" element={<Messages />} />
        </Routes>
      </div>
      <BottomNav />
    </BrowserRouter>
  );
}

export default App;
