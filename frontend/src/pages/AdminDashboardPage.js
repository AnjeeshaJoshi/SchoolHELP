import React from 'react';
// import { useAuth } from '../contexts/AuthContext';

const AdminDashboardPage = () => {
  // const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Admin Dashboard
        </h1>
        <p className="text-gray-600 mb-8">
          {/* Welcome back, {user?.firstName}! Manage your school's help requests and resources. */}
          Welcome back, Anjeesha Joshi! Manage your school's help requests and resources.
        </p>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8">
          <h2 className="text-xl font-semibold text-yellow-800 mb-4">
            Coming Soon!
          </h2>
          <p className="text-yellow-600">
            The admin dashboard is under development. 
            Check back soon for comprehensive school management features!
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;





