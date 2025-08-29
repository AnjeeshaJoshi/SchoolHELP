import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const StudentDashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Student Portal
        </h1>
        <p className="text-gray-600 mb-8">
          Welcome back, {user?.firstName}! Access educational resources and track your learning progress.
        </p>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8">
          <h2 className="text-xl font-semibold text-blue-800 mb-4">
            Coming Soon!
          </h2>
          <p className="text-blue-600">
            The student portal is under development. 
            Check back soon for access to educational resources and learning tools!
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboardPage;





