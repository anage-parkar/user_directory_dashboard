import React from 'react';
import { useNavigate } from 'react-router-dom';

import './sidebar.css';
interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleViewUsers = () => {
    navigate('/users'); 
  };

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <button className="close-btn" onClick={onClose}>x</button>
      <ul>
        <li onClick={handleViewUsers}>➡️ Users </li>
        <li></li>
        <li></li>
      </ul>
    </div>
  );
};
export default Sidebar;