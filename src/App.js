import React from 'react';
import './App.css'; 
import { Routes, Route } from 'react-router-dom'; 
import AppContent from './AppContent'; 
import SignupPage from './SignupPage'; 
import DetailsPage from './DetailsPage'; 
import VideoPlayer from './VideoPlayer'; 
import HomePage from './HomePage';  

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<AppContent />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/signup/details" element={<DetailsPage />} /> 
        <Route path="/loading" element={<VideoPlayer />} /> 
        
        <Route path="/home" element={<HomePage />} /> 

      </Routes>
    </div>
  );
}

export default App;