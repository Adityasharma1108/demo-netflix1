import React from 'react';
import './Header.css'; 
function Header() {
  return (
    <div className="header">
      <div className="header__logo">
               NETFLIX
      </div>
      <div className="header__nav">
        <select className="header__language">
          <option>English</option>
          <option>हिन्दी</option>
          <option>Punjabi</option>
        </select>
        <button className="header__signInBtn">
          Sign In
        </button>
      </div>
    </div>
  );
}
export default Header;