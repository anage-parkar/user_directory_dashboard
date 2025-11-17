import React from 'react';
import { useNavigate } from 'react-router-dom';
import './page.css';

const Page: React.FC = () => {
  const navigate = useNavigate();

  const handleViewUsers = () => {
    navigate('/users'); 
  };

  return (
    <div className="page-container">
      <h1 className="greet-text">Welcome to Parkar Digital!</h1>
      <p className="sub-text">Manage users easily and efficiently.</p>
      <button className="view-btn" onClick={handleViewUsers}>
        View Users
      </button>
    </div>
  );
};

export default Page;