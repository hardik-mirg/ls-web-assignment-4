import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Heart, Activity, User, LogOut, Italic } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          <Heart className="icon-logo" />
          <span>CityCare Hospital</span>
        </Link>
        <h2>Roll No:25B0045</h2>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/doctors">Doctors</Link>
          <Link to="/booking" className="btn btn-secondary nav-book-btn">Book Appointment</Link>
          
          {user ? (
            <>
              <Link to="/dashboard" className="nav-user-link">
                <User size={18} />
                <span>Dashboard {user.is_staff && '(Staff)'}</span>
              </Link>
              <button onClick={handleLogout} className="btn-logout" title="Logout">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-login-btn">Login</Link>
              <Link to="/register" className="btn btn-primary nav-signup-btn">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
