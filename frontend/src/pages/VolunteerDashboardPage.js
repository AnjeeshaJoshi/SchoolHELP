import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const VolunteerDashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Volunteer Hub
        </h1>
        <p className="text-gray-600 mb-8">
          Welcome back, {user?.firstName}! Find opportunities to help students and schools.
        </p>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-8">
          <h2 className="text-xl font-semibold text-green-800 mb-4">
            Coming Soon!
          </h2>
          <p className="text-green-600">
            The volunteer hub is under development. 
            Check back soon for volunteer opportunities and application tracking!
          </p>
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboardPage;





