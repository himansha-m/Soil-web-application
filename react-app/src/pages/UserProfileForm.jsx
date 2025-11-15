import React, { useState } from 'react';
import './UserProfileForm.css';

function UserProfileForm({ onSubmit }) {
  const [userData, setUserData] = useState({ // setting the userData state
    age: '',
    weight: '',
    height: '',
    activityLevel: '',
    dietaryPreferences: '',
    healthGoals: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target; // getting the name and value from the target
    setUserData(prevState => ({ // setting the userData state
      ...prevState,
      [name]: value // setting the name to the value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(userData) // calling the onSubmit function
  };

  return (
    <form onSubmit={handleSubmit} className="userProfileForm">
      <div className='form-group'>
        <label>Age</label>
        <input
          type="text"
          name="age"
          value={userData.age} // setting the value to the userData state
          onChange={handleChange} // calling the handleChange function
          placeholder="Enter your age"
        />
      </div>
      <div className='form-group'>
        <label>Weight</label>
        <input
          type="text"
          name="weight"
          value={userData.weight} // setting the value to the userData state
          onChange={handleChange} // calling the handleChange function
          placeholder="Enter your weight"
        />
      </div>
      <div className='form-group'>
        <label>Height</label>
        <input
          type="text"
          name="height"
          value={userData.height} // setting the value to the userData state
          onChange={handleChange} // calling the handleChange function
          placeholder="Enter your height"
        />
      </div>
      <div className='form-group'>
        <label>Activity Level</label>
        <input
          type="text"
          name="activityLevel"
          value={userData.activityLevel} // setting the value to the userData state
          onChange={handleChange}   // calling the handleChange function
          placeholder="Enter your activity level"
        />
      </div>
      <div className='form-group'>
        <label>Dietary Preferences</label>
        <input
          type="text"
          name="dietaryPreferences"
          value={userData.dietaryPreferences} // setting the value to the userData state
          onChange={handleChange} // calling the handleChange function
          placeholder="Enter your dietary preferences"
        />
      </div>
      <div className='form-group'>
        <label>Health Goals</label>
        <input
          type="text"
          name="healthGoals"
          value={userData.healthGoals} // setting the value to the userData state
          onChange={handleChange} // calling the handleChange function
          placeholder="Enter your health goals"
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}

export default UserProfileForm;
