import React from 'react';
import { FaTachometerAlt, FaUser, FaProductHunt, FaStar, FaSignOutAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './SideBar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <ul>
        <Link to="/Dashboard" className="sidebar-link">
          <li>
            <FaTachometerAlt className="icon" />
            <span>Dashboard</span>
          </li>
        </Link>
        <Link to="/UserActions" className="sidebar-link">
          <li>
            <FaUser className="icon" />
            <span>User Actions</span>
          </li>
        </Link>
        <Link to="/ProductActions" className="sidebar-link">
        <li>
          <FaProductHunt className="icon" />
          <span>Product Actions</span>
        </li>
        </Link>
        <Link to="/ReviewActions" className="sidebar-link">
        <li>
          <FaStar className="icon" />
          <span>Review Actions</span>
        </li>
        </Link>
        <li>
          <FaSignOutAlt className="icon" />
          <span>Logout</span>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
