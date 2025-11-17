import React from 'react';
import './header.css';
import { useNavigate } from 'react-router-dom';

import { FaBars } from 'react-icons/fa';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const navigate = useNavigate();

  const handleViewUsers = () => {
    navigate('/'); 
  };
  return(
  <div className="header">
    <div className="navbar">
      <div className="menu-icon" onClick={onMenuClick}>
        <FaBars size={24} color="#fff" />
      </div>
      <div className="logo-text">
          <img onClick={handleViewUsers} className='logo' src="https://cdn.vectorstock.com/i/500p/00/21/abstract-blue-wave-logo-vector-54330021.jpg" alt="Parkar Digital" height='65px' />

      </div>
      <ul className="nav-links">
        <li>User Dasboard</li>
      </ul>
    </div>
  </div>
);
}
export default Header;