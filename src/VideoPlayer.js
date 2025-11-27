import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import VideoSource from './netflix-promo.mp4'; 
import './VideoPlayer.css'; 

const VIDEO_DURATION_MS =5500; 
function VideoPlayer() {
  const navigate = useNavigate();
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.error("Autoplay failed:", error);
      });
    }

    const timer = setTimeout(() => {
      navigate('/home'); 
    }, VIDEO_DURATION_MS);

    // Cleanup function
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="videoPlayer">
      <video 
        ref={videoRef}
        src={VideoSource} 
        className="videoPlayer__video"
        type="video/mp4"
        autoPlay 
        playsInline 
      />
    </div>
  );
}

export default VideoPlayer;