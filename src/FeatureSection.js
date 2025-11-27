import React from 'react';
import './FeatureSection.css';
const TV_IMAGE = 'C:\Users\User\react4\reactapp\src\netflix-background.jpg'; 
const DOWNLOAD_IMAGE = 'C:\Users\User\react4\reactapp\src\netflix-background.jpg'; 
function FeatureSection({ title, subtitle, imageUrl, isImageLeft }) {
  const contentOrderClass = isImageLeft ? 'row--image-left' : 'row--text-left';

  return (
    <div className="featureSection">
      <div className={`featureSection__row ${contentOrderClass}`}>
        
        {/* Text Column */}
        <div className="featureSection__text">
          <h1>{title}</h1>
          <h2>{subtitle}</h2>
        </div>

        {/* Media (Image/Video) Column */}
        <div className="featureSection__media">
          <img src={imageUrl} alt={title} />
        </div>

      </div>
    </div>
  );
}

export default FeatureSection;