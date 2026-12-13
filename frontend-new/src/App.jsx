import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Members from './Members';
import './App.css';

const Home = () => {
  return (
    <div className="home-container" style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>Hostel Management System Dashboard</h1>
      <p style={{ textAlign: 'center' }}>Manage all hostel operations here.</p>
      <hr style={{ margin: '30px 0' }} />
      <Members />
    </div>
  );
};

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
