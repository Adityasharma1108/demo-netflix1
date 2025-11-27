import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './DetailsPage.css';

function DetailsPage() {
  const navigate = useNavigate(); 
  
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    sex: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('User Details Submitted:', formData);
    navigate('/loading'); 
  };

  return (
    <div className="detailsPage">
      <div className="detailsPage__container">
        <h1>Step 2 of 2: Tell us about yourself</h1>
        <p>This information helps us personalize your streaming recommendations.</p>
        
        <form className="detailsPage__form" onSubmit={handleSubmit}>
          
          <input 
            type="text" 
            name="name" 
            placeholder="Full Name" 
            value={formData.name} 
            onChange={handleChange} 
            required
          />
          
          <input 
            type="number" 
            name="age" 
            placeholder="Age" 
            value={formData.age} 
            onChange={handleChange} 
            required
          />

          <div className="detailsPage__radioGroup">
            <label>Sex:</label>
            <label>
              <input 
                type="radio" 
                name="sex" 
                value="male" 
                checked={formData.sex === 'male'} 
                onChange={handleChange} 
              /> Male
            </label>
            <label>
              <input 
                type="radio" 
                name="sex" 
                value="female" 
                checked={formData.sex === 'female'} 
                onChange={handleChange} 
              /> Female
            </label>
          </div>

          <button type="submit" className="detailsPage__submitBtn">
            Final Step (Submit Details)
          </button>
        </form>
      </div>
    </div>
  );
}

export default DetailsPage;