import React from 'react';
import './Row.css'; 

function Row({ title, movies, isTop10 }) { 
  return (
    <div className="row">
      <h2>{title}</h2>
      
      <div className={`row__posters ${isTop10 ? 'row__posters--top10' : ''}`}>
        
        {movies.map((movie, index) => (
          <div key={movie.id} className="row__posterContainer">
            
            {isTop10 && (
                <div className="row__rankNumber">
                    {index + 1} 
                </div>
            )}

            <img
              className={`row__poster ${isTop10 ? 'row__poster--top10' : ''}`}
              src={movie.imgUrl}
              alt={movie.title}
            />
            <div className="row__titleOverlay">{movie.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Row;