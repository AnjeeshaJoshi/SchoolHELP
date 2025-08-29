import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaHandsHelping, FaBookOpen, FaUsers, FaChartLine, FaBell, FaSearch, FaPlus, FaEye, FaEdit, FaTrash, FaStar, FaRocket, FaLightbulb } from 'react-icons/fa';

const Dashboard3D = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { title: 'Total Students', value: '1,234', icon: FaGraduationCap, color: 'primary', change: '+12%', trend: 'up' },
    { title: 'Active Volunteers', value: '89', icon: FaHandsHelping, color: 'success', change: '+8%', trend: 'up' },
    { title: 'Resources Shared', value: '456', icon: FaBookOpen, color: 'info', change: '+15%', trend: 'up' },
    { title: 'Total Requests', value: '67', icon: FaUsers, color: 'warning', change: '-3%', trend: 'down' }
  ];

  const recentRequests = [
    { id: 1, title: 'Math Tutoring Needed', student: 'Sarah Johnson', grade: '8th Grade', status: 'pending', priority: 'high' },
    { id: 2, title: 'Science Project Help', student: 'Mike Chen', grade: '10th Grade', status: 'approved', priority: 'medium' },
    { id: 3, title: 'Reading Support', student: 'Emma Davis', grade: '6th Grade', status: 'completed', priority: 'low' },
    { id: 4, title: 'Art Workshop', student: 'Alex Brown', grade: '9th Grade', status: 'pending', priority: 'medium' }
  ];

  const upcomingEvents = [
    { title: 'Volunteer Training', date: '2024-01-15', time: '10:00 AM', type: 'training' },
    { title: 'School Visit', date: '2024-01-18', time: '2:00 PM', type: 'visit' },
    { title: 'Resource Review', date: '2024-01-20', time: '11:00 AM', type: 'review' }
  ];

  const quickActions = [
    { title: 'New Request', icon: FaPlus, color: 'primary', link: '/requests/new' },
    { title: 'Add Resource', icon: FaBookOpen, color: 'success', link: '/resources/new' },
    { title: 'View Reports', icon: FaChartLine, color: 'info', link: '/reports' },
    { title: 'Manage Users', icon: FaUsers, color: 'warning', link: '/users' }
  ];

  return (
    <div className="dashboard-3d">
      {/* Background 3D Elements */}
      <div className="background-3d">
        <div className="floating-elements">
          <div className="element element-1"><FaRocket size={50} /></div>
          <div className="element element-2"><FaLightbulb size={45} /></div>
          <div className="element element-3"><FaStar size={40} /></div>
          <div className="element element-4"><FaGraduationCap size={55} /></div>
        </div>
      </div>

      <div className="container-fluid">
        {/* Header Section */}
        <div className={`dashboard-header ${isVisible ? 'header-visible' : ''}`}>
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="dashboard-title">
                <FaGraduationCap className="title-icon me-3" />
                SchoolHelp Dashboard
              </h1>
              <p className="dashboard-subtitle">Welcome back! Here's what's happening today.</p>
            </div>
            <div className="col-md-6">
              <div className="header-actions">
                <div className="search-box-3d">
                  <FaSearch className="search-icon" />
                  <input type="text" placeholder="Search..." className="search-input" />
                </div>
                <button className="btn btn-3d btn-outline btn-sm">
                  <FaBell />
                  <span className="notification-badge">3</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className={`nav-tabs-3d ${isVisible ? 'tabs-visible' : ''}`}>
          <div className="nav-tabs-wrapper">
            <button 
              className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button 
              className={`nav-tab ${activeTab === 'requests' ? 'active' : ''}`}
              onClick={() => setActiveTab('requests')}
            >
              Requests
            </button>
            <button 
              className={`nav-tab ${activeTab === 'resources' ? 'active' : ''}`}
              onClick={() => setActiveTab('resources')}
            >
              Resources
            </button>
            <button 
              className={`nav-tab ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              Analytics
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className={`stats-section ${isVisible ? 'stats-visible' : ''}`}>
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-6 col-lg-3">
                <div className="stat-card-3d" style={{animationDelay: `${0.2 + index * 0.1}s`}}>
                  <div className="stat-header">
                    <div className={`stat-icon stat-${stat.color}`}>
                      <stat.icon size={24} />
                    </div>
                    <div className={`trend-indicator trend-${stat.trend}`}>
                      {stat.change}
                    </div>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-title">{stat.title}</div>
                  </div>
                  <div className="stat-shadow"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className={`main-content ${isVisible ? 'content-visible' : ''}`}>
          <div className="row g-4">
            {/* Recent Requests */}
            <div className="col-lg-8">
              <div className="content-card-3d requests-card">
                <div className="card-header-3d">
                  <h3 className="card-title">Recent Requests</h3>
                  <Link to="/requests" className="view-all-btn">View All</Link>
                </div>
                <div className="card-body-3d">
                  <div className="requests-list">
                    {recentRequests.map((request, index) => (
                      <div key={request.id} className="request-item-3d" style={{animationDelay: `${0.3 + index * 0.1}s`}}>
                        <div className="request-info">
                          <h4 className="request-title">{request.title}</h4>
                          <p className="request-details">
                            <span className="student">{request.student}</span> • 
                            <span className="grade">{request.grade}</span>
                          </p>
                        </div>
                        <div className="request-meta">
                          <span className={`status-badge status-${request.status}`}>
                            {request.status}
                          </span>
                          <span className={`priority-badge priority-${request.priority}`}>
                            {request.priority}
                          </span>
                        </div>
                        <div className="request-actions">
                          <button className="action-btn btn-view" title="View Details">
                            <FaEye />
                          </button>
                          <button className="action-btn btn-edit" title="Edit">
                            <FaEdit />
                          </button>
                          <button className="action-btn btn-delete" title="Delete">
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <div className="sidebar-3d">
                {/* Quick Actions */}
                <div className="content-card-3d quick-actions-card">
                  <div className="card-header-3d">
                    <h3 className="card-title">Quick Actions</h3>
                  </div>
                  <div className="card-body-3d">
                    <div className="quick-actions-grid">
                      {quickActions.map((action, index) => (
                        <Link key={index} to={action.link} className="quick-action-3d" style={{animationDelay: `${0.4 + index * 0.1}s`}}>
                          <div className={`action-icon action-${action.color}`}>
                            <action.icon size={20} />
                          </div>
                          <span className="action-title">{action.title}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Upcoming Events */}
                <div className="content-card-3d events-card">
                  <div className="card-header-3d">
                    <h3 className="card-title">Upcoming Events</h3>
                  </div>
                  <div className="card-body-3d">
                    <div className="events-list">
                      {upcomingEvents.map((event, index) => (
                        <div key={index} className="event-item-3d" style={{animationDelay: `${0.5 + index * 0.1}s`}}>
                          <div className="event-icon">
                            <FaStar size={16} />
                          </div>
                          <div className="event-details">
                            <h5 className="event-title">{event.title}</h5>
                            <p className="event-time">{event.date} at {event.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3D CSS Styles */}
      <style jsx>{`
        .dashboard-3d {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 25%, #dee2e6 50%, #ced4da 75%, #adb5bd 100%);
          perspective: 1000px;
          overflow-x: hidden;
        }

        /* Background 3D Elements */
        .background-3d {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
        }

        .floating-elements {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .element {
          position: absolute;
          color: rgba(102, 126, 234, 0.1);
          animation: float3D 12s ease-in-out infinite;
        }

        .element-1 { top: 10%; left: 5%; animation-delay: 0s; }
        .element-2 { top: 20%; right: 10%; animation-delay: 3s; }
        .element-3 { bottom: 30%; left: 15%; animation-delay: 6s; }
        .element-4 { top: 60%; right: 20%; animation-delay: 9s; }

        @keyframes float3D {
          0%, 100% { 
            transform: translateZ(0px) translateY(0px) rotateX(0deg) rotateY(0deg); 
          }
          33% { 
            transform: translateZ(25px) translateY(-25px) rotateX(8deg) rotateY(8deg); 
          }
          66% { 
            transform: translateZ(12px) translateY(20px) rotateX(-4deg) rotateY(-4deg); 
          }
        }

        /* Dashboard Header */
        .dashboard-header {
          padding: 2rem 0;
          transform-style: preserve-3d;
          opacity: 0;
          animation: slideInDown 1s ease-out forwards;
          position: relative;
          z-index: 10;
        }

        .header-visible {
          opacity: 1;
        }

        .dashboard-title {
          font-size: 2.5rem;
          font-weight: 800;
          color: #2c3e50;
          margin-bottom: 0.5rem;
          transform: translateZ(20px);
        }

        .title-icon {
          color: var(--bs-primary);
        }

        .dashboard-subtitle {
          color: #6c757d;
          font-size: 1.1rem;
          transform: translateZ(15px);
        }

        .header-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
          align-items: center;
        }

        .search-box-3d {
          position: relative;
          transform: translateZ(10px);
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #6c757d;
        }

        .search-input {
          padding: 0.75rem 1rem 0.75rem 2.5rem;
          border: 2px solid #e9ecef;
          border-radius: 25px;
          background: white;
          width: 250px;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: var(--bs-primary);
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .notification-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #dc3545;
          color: white;
          border-radius: 50%;
          width: 18px;
          height: 18px;
          font-size: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Navigation Tabs */
        .nav-tabs-3d {
          margin-bottom: 2rem;
          transform-style: preserve-3d;
          opacity: 0;
          animation: slideInUp 1s ease-out forwards;
          animation-delay: 0.2s;
        }

        .tabs-visible {
          opacity: 1;
        }

        .nav-tabs-wrapper {
          display: flex;
          gap: 0.5rem;
          background: white;
          padding: 0.5rem;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .nav-tab {
          padding: 0.75rem 1.5rem;
          border: none;
          background: transparent;
          border-radius: 10px;
          font-weight: 600;
          color: #6c757d;
          transition: all 0.3s ease;
          cursor: pointer;
          transform: translateZ(5px);
        }

        .nav-tab:hover {
          background: rgba(102, 126, 234, 0.1);
          color: var(--bs-primary);
          transform: translateZ(10px);
        }

        .nav-tab.active {
          background: var(--bs-primary);
          color: white;
          transform: translateZ(15px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
        }

        /* Stats Section */
        .stats-section {
          margin-bottom: 2rem;
          transform-style: preserve-3d;
          opacity: 0;
          animation: slideInUp 1s ease-out forwards;
          animation-delay: 0.4s;
        }

        .stats-visible {
          opacity: 1;
        }

        .stat-card-3d {
          background: white;
          border-radius: 20px;
          padding: 1.5rem;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          transform-style: preserve-3d;
          transition: all 0.5s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .stat-card-3d:hover {
          transform: rotateY(10deg) rotateX(5deg) translateZ(20px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
        }

        .stat-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .stat-icon {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.2rem;
        }

        .stat-primary { background: linear-gradient(135deg, #667eea, #764ba2); }
        .stat-success { background: linear-gradient(135deg, #28a745, #20c997); }
        .stat-info { background: linear-gradient(135deg, #17a2b8, #6f42c1); }
        .stat-warning { background: linear-gradient(135deg, #ffc107, #fd7e14); }

        .trend-indicator {
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.25rem 0.5rem;
          border-radius: 15px;
        }

        .trend-up { color: #28a745; background: rgba(40, 167, 69, 0.1); }
        .trend-down { color: #dc3545; background: rgba(220, 53, 69, 0.1); }

        .stat-content {
          text-align: center;
        }

        .stat-value {
          font-size: 2rem;
          font-weight: 800;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .stat-title {
          color: #6c757d;
          font-weight: 500;
        }

        .stat-shadow {
          position: absolute;
          bottom: -10px;
          left: 10%;
          width: 80%;
          height: 20px;
          background: rgba(0, 0, 0, 0.1);
          border-radius: 50%;
          filter: blur(5px);
          transform: translateZ(-10px);
        }

        /* Main Content */
        .main-content {
          transform-style: preserve-3d;
          opacity: 0;
          animation: slideInUp 1s ease-out forwards;
          animation-delay: 0.6s;
        }

        .content-visible {
          opacity: 1;
        }

        .content-card-3d {
          background: white;
          border-radius: 20px;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          transform-style: preserve-3d;
          transition: all 0.5s ease;
          overflow: hidden;
        }

        .content-card-3d:hover {
          transform: translateZ(10px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
        }

        .card-header-3d {
          padding: 1.5rem;
          border-bottom: 1px solid #e9ecef;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin: 0;
        }

        .view-all-btn {
          color: var(--bs-primary);
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .view-all-btn:hover {
          color: #5a6fd8;
          text-decoration: underline;
        }

        .card-body-3d {
          padding: 1.5rem;
        }

        /* Requests List */
        .requests-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .request-item-3d {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 15px;
          transition: all 0.3s ease;
          transform: translateZ(5px);
        }

        .request-item-3d:hover {
          background: white;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          transform: translateZ(10px);
        }

        .request-info {
          flex: 1;
        }

        .request-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 0.25rem;
        }

        .request-details {
          color: #6c757d;
          font-size: 0.875rem;
          margin: 0;
        }

        .student, .grade {
          margin: 0 0.25rem;
        }

        .request-meta {
          display: flex;
          gap: 0.5rem;
          margin: 0 1rem;
        }

        .status-badge, .priority-badge {
          padding: 0.25rem 0.75rem;
          border-radius: 15px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: capitalize;
        }

        .status-pending { background: rgba(255, 193, 7, 0.1); color: #856404; }
        .status-approved { background: rgba(40, 167, 69, 0.1); color: #155724; }
        .status-completed { background: rgba(23, 162, 184, 0.1); color: #0c5460; }

        .priority-high { background: rgba(220, 53, 69, 0.1); color: #721c24; }
        .priority-medium { background: rgba(255, 193, 7, 0.1); color: #856404; }
        .priority-low { background: rgba(40, 167, 69, 0.1); color: #155724; }

        .request-actions {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          width: 35px;
          height: 35px;
          border: none;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          color: white;
        }

        .btn-view { background: var(--bs-info); }
        .btn-edit { background: var(--bs-warning); }
        .btn-delete { background: var(--bs-danger); }

        .action-btn:hover {
          transform: scale(1.1);
        }

        /* Sidebar */
        .sidebar-3d {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        /* Quick Actions */
        .quick-actions-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .quick-action-3d {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.5rem;
          background: #f8f9fa;
          border-radius: 15px;
          text-decoration: none;
          color: #2c3e50;
          transition: all 0.3s ease;
          transform: translateZ(5px);
        }

        .quick-action-3d:hover {
          background: white;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          transform: translateZ(15px);
          text-decoration: none;
          color: #2c3e50;
        }

        .action-icon {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          margin-bottom: 1rem;
        }

        .action-primary { background: linear-gradient(135deg, #667eea, #764ba2); }
        .action-success { background: linear-gradient(135deg, #28a745, #20c997); }
        .action-info { background: linear-gradient(135deg, #17a2b8, #6f42c1); }
        .action-warning { background: linear-gradient(135deg, #ffc107, #fd7e14); }

        .action-title {
          font-weight: 600;
          text-align: center;
        }

        /* Events List */
        .events-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .event-item-3d {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 15px;
          transition: all 0.3s ease;
          transform: translateZ(5px);
        }

        .event-item-3d:hover {
          background: white;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          transform: translateZ(10px);
        }

        .event-icon {
          width: 35px;
          height: 35px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .event-title {
          font-size: 1rem;
          font-weight: 600;
          color: #2c3e50;
          margin: 0 0 0.25rem 0;
        }

        .event-time {
          color: #6c757d;
          font-size: 0.875rem;
          margin: 0;
        }

        /* 3D Button */
        .btn-3d {
          position: relative;
          transform-style: preserve-3d;
          transition: all 0.3s ease;
          border: none;
          background: transparent;
        }

        .btn-3d:hover {
          transform: translateY(-2px) translateZ(10px);
        }

        .btn-3d.btn-outline {
          background: transparent;
          border: 2px solid #6c757d;
          color: #6c757d;
          padding: 0.5rem 1rem;
          border-radius: 25px;
          font-weight: 600;
        }

        .btn-3d.btn-outline:hover {
          background: #6c757d;
          color: white;
        }

        /* Animations */
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-50px) translateZ(0);
          }
          to {
            opacity: 1;
            transform: translateY(0) translateZ(0);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(50px) translateZ(0);
          }
          to {
            opacity: 1;
            transform: translateY(0) translateZ(0);
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .dashboard-title {
            font-size: 2rem;
          }
          
          .header-actions {
            justify-content: flex-start;
            margin-top: 1rem;
          }
          
          .search-input {
            width: 200px;
          }
          
          .nav-tabs-wrapper {
            flex-wrap: wrap;
          }
          
          .quick-actions-grid {
            grid-template-columns: 1fr;
          }
        }

        /* Smooth transitions */
        * {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
    </div>
  );
};

export default Dashboard3D;
