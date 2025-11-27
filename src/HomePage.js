import React from 'react';
import Row from './Row'; 
import Header from './Header'; 
import LatestReleaseSlider from './LatestReleaseSlider';
import Footer from './Footer'; 

import Bg1Image from './BG1.jpg'; 
import baramulla from './baramulla.jpg';
import Ek_Chatur_Naar from './Ek_Chatur_Naar.jpg'; 
import Frankenstein from './Frankenstein_(2015_film).jpg'; 
import idli_kadai from './idli-kadai.webp'; 
import ChakDeIndia from './Chak_De_India.jpg'; 


function HomePage() {

  const top10Data = [
    { id: 401, title: "Baramulla", imgUrl: baramulla }, 
    { id: 402, title: "Ek Chatur Naar", imgUrl: Ek_Chatur_Naar },
    { id: 403, title: "Frankenstein", imgUrl: Frankenstein },
    { id: 404, title: "Idli Kadai", imgUrl: idli_kadai },
    { id: 405, title: "Chak De India", imgUrl: ChakDeIndia }, 
  ];

  return (
    <div className="homeScreen" style={{ backgroundColor: '#141414', minHeight: '100vh', paddingTop: '70px' }}>
      
      <Header /> 

      <LatestReleaseSlider featuredImage={Bg1Image} />
        <div className="homeScreen__topSection" style={{ marginTop: '-60px', position: 'relative', zIndex: 5 }}>
        <Row 
            title="Top 5 Movies in Netflix Today" 
            movies={top10Data} 
            isTop10={true} 
        />
      </div>

      <Footer />
      
    </div>
  );
}

export default HomePage;