import React from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import './App.css';
import AdminPanel from './pages/AdminPanel.jsx';
import NavBar from './NavBar/NavBar.jsx';
import Dashboards from './pages/DashBoard.jsx';
import UserActions from './pages/UserActions.jsx';
import ProductActions from './pages/ProductActions.jsx';
import ReviewActions from './pages/ReviewActions.jsx';
import Sidebar from './SideBar/SideBar.jsx';

function App() {
  return (
    <Router>
      <div className="App">
        <Sidebar />
        <div className="main-container">
          <NavBar />
          <Routes>
            <Route path="/" element={<AdminPanel />} />
            <Route path="/Dashboard" element={<Dashboards />} />
            <Route path="/UserActions" element={<UserActions />} />
            <Route path="/ProductActions" element={<ProductActions />} />
            <Route path="/ReviewActions" element={<ReviewActions />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
