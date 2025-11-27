import React from 'react';
import './HeroSection.css';
import { useNavigate } from 'react-router-dom'; 

function HeroSection() {
  
  const navigate = useNavigate();

  const handleGetStarted = (e) => {
    navigate('/signup'); 
  };
  
  return (
    <div className="heroSection">
      <div className="heroSection__gradient"></div> 
      
      <div className="heroSection__content">
        <h1>Unlimited movies, shows, and more</h1>
        <h2>Starts at ₹199.</h2>
        
        <p>Ready to watch? Enter your email to create or restart your membership.</p>
        
        <form className="heroSection__input" onSubmit={handleGetStarted}>
          <input type="email" placeholder="Email address" required />
          <button type="submit" className="heroSection__getStartedBtn"> 
            Get Started &gt; 
          </button>
        </form>
      </div>
    </div>
  );
}

export default HeroSection;