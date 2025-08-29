import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FaBars, FaTimes, FaUser, FaSignOutAlt, FaCog } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout, isAdmin, isVolunteer, isStudent } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navLinks = [
    { to: '/', label: 'Home', public: true },
    { to: '/dashboard', label: 'Dashboard', public: true },
    { to: '/requests', label: 'Requests', public: true },
    { to: '/resources', label: 'Resources', public: true },
    { to: '/profile', label: 'Profile', public: true },
  ];

  const roleSpecificLinks = () => {
    if (isAdmin()) {
      return [
        { to: '/admin', label: 'Admin Panel', icon: '👑' },
      ];
    } else if (isVolunteer()) {
      return [
        { to: '/volunteer', label: 'Volunteer Hub', icon: '🤝' },
      ];
    } else if (isStudent()) {
      return [
        { to: '/student', label: 'Student Portal', icon: '📚' },
      ];
    }
    return [];
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm border-bottom">
      <div className="container">
        {/* Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <div className="bg-primary rounded-3 d-flex align-items-center justify-content-center me-2" style={{width: '32px', height: '32px'}}>
            <span className="text-white fw-bold fs-5">S</span>
          </div>
          <span className="fs-4 fw-bold text-dark">SchoolHelp</span>
        </Link>

        {/* Mobile menu button */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        {/* Navigation Links */}
        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.to}>
                <Link
                  to={link.to}
                  className={`nav-link ${isActive(link.to) ? 'active fw-bold' : ''}`}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            {/* Role-specific links */}
            {roleSpecificLinks().map((link) => (
              <li className="nav-item" key={link.to}>
                <Link
                  to={link.to}
                  className={`nav-link ${isActive(link.to) ? 'active fw-bold' : ''}`}
                  onClick={closeMenu}
                >
                  <span className="me-1">{link.icon}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* User Menu / Auth Buttons */}
          <div className="d-flex align-items-center">
            {user ? (
              <div className="dropdown">
                <button 
                  className="btn btn-outline-primary dropdown-toggle d-flex align-items-center"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-2" style={{width: '32px', height: '32px'}}>
                    <FaUser className="text-primary" />
                  </div>
                  <span>{user.firstName}</span>
                </button>
                
                <ul className="dropdown-menu dropdown-menu-end">
                  <li className="dropdown-header">
                    <div className="fw-bold">{user.firstName} {user.lastName}</div>
                    <div className="text-muted text-capitalize">{user.role}</div>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  
                  <li>
                    <Link
                      to="/profile"
                      className="dropdown-item d-flex align-items-center"
                      onClick={closeMenu}
                    >
                      <FaCog className="text-muted me-2" />
                      <span>Settings</span>
                    </Link>
                  </li>
                  
                  <li>
                    <button
                      onClick={handleLogout}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <FaSignOutAlt className="text-muted me-2" />
                      <span>Logout</span>
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-3">
                <Link
                  to="/login"
                  className="btn btn-outline-primary"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn btn-primary"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

