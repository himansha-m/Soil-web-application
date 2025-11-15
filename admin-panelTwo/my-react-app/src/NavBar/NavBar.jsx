import React from 'react';
import './NavBar.css';
import { FaBars, FaBell, FaUserCircle } from 'react-icons/fa';

const NavBar = () => {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <FaBars className="hamburger-icon" />
        <span className="navbar-title">Soil Admin Panel</span>
      </div>
      <div className="navbar-right">
        <FaBell className="notification-icon" />
        <FaUserCircle className="profile-icon" />
      </div>
    </div>
  );
};

export default NavBar;
