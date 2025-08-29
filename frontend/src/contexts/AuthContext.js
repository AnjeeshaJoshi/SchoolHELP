import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  // Frontend auth disabled: expose a null user and non-loading state
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(null);

  // Login function
  const login = async () => ({ success: true });

  // Register function
  const register = async () => ({ success: true });

  // Logout function
  const logout = () => {
    setToken(null);
    setUser(null);
  };

  // Update user profile
  const updateProfile = async () => ({ success: false, message: 'Auth disabled' });

  // Check if user has specific role
  const hasRole = () => false;

  // Check if user has any of the specified roles
  const hasAnyRole = () => false;

  // Check if user is admin
  const isAdmin = () => false;

  // Check if user is volunteer
  const isVolunteer = () => false;

  // Check if user is student
  const isStudent = () => false;

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    updateProfile,
    hasRole,
    hasAnyRole,
    isAdmin,
    isVolunteer,
    isStudent
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};




