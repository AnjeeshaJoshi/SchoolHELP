import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import { toast } from 'react-toastify';
import axios from 'axios';

// Context
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingSpinner from './components/common/LoadingSpinner';

// Pages
import HomePage from './pages/HomePage3D';
import LoginPage from './pages/LoginPage3D';
import RegisterPage from './pages/RegisterPage3D';
import DashboardPage from './pages/Dashboard3D';
import RequestsPage from './pages/RequestsPage';
import ResourcesPage from './pages/ResourcesPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import VolunteerDashboardPage from './pages/VolunteerDashboardPage';
import StudentDashboardPage from './pages/StudentDashboardPage';

// Authentication is disabled on the frontend. All routes are public.

// Main App Routes
const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Previously protected routes are now public */}
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/requests" element={<RequestsPage />} />
      <Route path="/resources" element={<ResourcesPage />} />

      {/* Role-specific routes are also public */}
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="/volunteer" element={<VolunteerDashboardPage />} />
      <Route path="/student" element={<StudentDashboardPage />} />

      {/* Catch all route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

// Main App Component
const App = () => {
  // Configure axios defaults
  React.useEffect(() => {
    axios.defaults.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    
    // Auth is disabled: do not attach auth tokens
    axios.interceptors.request.use(
      (config) => {
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Do not auto-redirect on 401; just surface the error
    axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.data?.message) {
          toast.error(error.response.data.message);
        } else {
          toast.error('An error occurred. Please try again.');
        }
        
        return Promise.reject(error);
      }
    );
  }, []);

  return (
    <AuthProvider>
      <div className="App">
        <Navbar />
        <main className="min-h-screen">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
};

export default App;

