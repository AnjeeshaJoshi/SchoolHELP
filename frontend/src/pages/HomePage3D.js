import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaHandsHelping, FaBookOpen, FaUsers, FaChartLine, FaShieldAlt, FaRocket, FaLightbulb, FaStar, FaArrowRight } from 'react-icons/fa';

const HomePage3D = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      icon: <FaGraduationCap size={48} />,
      title: 'Educational Support',
      description: 'Connect schools with qualified volunteers and resources.',
      color: 'primary'
    },
    {
      icon: <FaHandsHelping size={48} />,
      title: 'Volunteer Opportunities',
      description: 'Find meaningful ways to contribute to education.',
      color: 'success'
    },
    {
      icon: <FaBookOpen size={48} />,
      title: 'Resource Library',
      description: 'Access comprehensive educational materials.',
      color: 'info'
    },
    {
      icon: <FaUsers size={48} />,
      title: 'Community Building',
      description: 'Build strong connections between schools.',
      color: 'warning'
    },
    {
      icon: <FaChartLine size={48} />,
      title: 'Progress Tracking',
      description: 'Monitor student progress and impact.',
      color: 'primary'
    },
    {
      icon: <FaShieldAlt size={48} />,
      title: 'Safe & Secure',
      description: 'Verified volunteers and secure platform.',
      color: 'danger'
    }
  ];

  const stats = [
    { number: '500+', label: 'Schools Connected', icon: FaGraduationCap },
    { number: '2,000+', label: 'Volunteers', icon: FaHandsHelping },
    { number: '10,000+', label: 'Students Helped', icon: FaUsers },
    { number: '5,000+', label: 'Resources Shared', icon: FaBookOpen }
  ];

  return (
    <div className="homepage-3d">
      {/* Hero Section */}
      <section className={`hero-section ${isVisible ? 'hero-visible' : ''}`}>
        <div className="hero-background">
          <div className="floating-shapes">
            <div className="shape shape-1"><FaRocket size={40} /></div>
            <div className="shape shape-2"><FaLightbulb size={35} /></div>
            <div className="shape shape-3"><FaStar size={30} /></div>
            <div className="shape shape-4"><FaGraduationCap size={45} /></div>
          </div>
        </div>
        
        <div className="container">
          <div className="hero-content text-center">
            <div className="hero-logo mb-4">
              <div className="logo-3d">
                <FaGraduationCap size={80} className="text-warning" />
              </div>
            </div>
            
            <h1 className="hero-title mb-4">
              <span className="title-line">Connecting Schools with</span>
              <span className="title-line highlight">Amazing Volunteers</span>
            </h1>
            
            <p className="hero-description mb-5">
              SchoolHelp bridges the gap between schools in need and volunteers who want to make a difference.
            </p>
            
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-3d btn-primary btn-lg me-3">
                <FaRocket className="me-2" />
                Get Started Today
              </Link>
              <Link to="/login" className="btn btn-3d btn-outline btn-lg">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-5">
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className="stat-card-3d" style={{animationDelay: `${0.2 + index * 0.1}s`}}>
                  <div className="stat-icon">
                    <stat.icon size={40} className="text-primary" />
                  </div>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2 className="section-title">Why Choose SchoolHelp?</h2>
            <p className="section-subtitle">
              Our platform provides comprehensive solutions for schools, volunteers, and students.
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card-3d" style={{animationDelay: `${0.2 + index * 0.1}s`}}>
                <div className="feature-content">
                  <div className="feature-icon">
                    {feature.icon}
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5">
        <div className="container">
          <div className="cta-content text-center">
            <h2 className="cta-title mb-4">Ready to Make a Difference?</h2>
            <p className="cta-description mb-5">
              Join thousands of educators, volunteers, and students using SchoolHelp.
            </p>
            
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-3d btn-warning btn-lg me-3">
                Join SchoolHelp
              </Link>
              <Link to="/about" className="btn btn-3d btn-outline btn-lg">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3D CSS Styles */}
      <style jsx>{`
        .homepage-3d {
          perspective: 1000px;
          overflow-x: hidden;
        }

        /* Hero Section */
        .hero-section {
          position: relative;
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%);
          display: flex;
          align-items: center;
          transform-style: preserve-3d;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          z-index: -1;
          pointer-events: none;
        }

        .floating-shapes {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .shape {
          position: absolute;
          color: rgba(255, 255, 255, 0.1);
          animation: float3D 8s ease-in-out infinite;
        }

        .shape-1 { top: 10%; left: 5%; animation-delay: 0s; }
        .shape-2 { top: 20%; right: 10%; animation-delay: 2s; }
        .shape-3 { bottom: 30%; left: 15%; animation-delay: 4s; }
        .shape-4 { top: 60%; right: 20%; animation-delay: 1s; }

        @keyframes float3D {
          0%, 100% { 
            transform: translateZ(0px) translateY(0px) rotateX(0deg) rotateY(0deg); 
          }
          33% { 
            transform: translateZ(20px) translateY(-20px) rotateX(5deg) rotateY(5deg); 
          }
          66% { 
            transform: translateZ(10px) translateY(10px) rotateX(-5deg) rotateY(-5deg); 
          }
        }

        .hero-content {
          transform-style: preserve-3d;
          z-index: 10;
          position: relative;
        }

        .hero-logo {
          transform: translateZ(50px);
        }

        .logo-3d {
          width: 120px;
          height: 120px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          animation: logoFloat 3s ease-in-out infinite;
        }

        @keyframes logoFloat {
          0%, 100% { transform: translateY(0px) rotateY(0deg); }
          50% { transform: translateY(-10px) rotateY(180deg); }
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          color: white;
          transform: translateZ(30px);
        }

        .title-line {
          display: block;
          margin-bottom: 0.5rem;
          opacity: 0;
          animation: slideInUp 1s ease-out forwards;
        }

        .title-line.highlight {
          color: #ffc107;
          font-size: 4rem;
        }

        .hero-description {
          font-size: 1.3rem;
          color: rgba(255, 255, 255, 0.9);
          max-width: 800px;
          margin: 0 auto;
          transform: translateZ(20px);
        }

        /* 3D Buttons */
        .btn-3d {
          position: relative;
          transform-style: preserve-3d;
          transition: all 0.3s ease;
          border: none;
          background: transparent;
        }

        .btn-3d:hover {
          transform: translateY(-5px) translateZ(10px);
        }

        .btn-3d.btn-primary {
          background: var(--bs-primary);
          color: white;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }

        .btn-3d.btn-outline {
          background: transparent;
          border: 2px solid white;
          color: white;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
        }

        .btn-3d.btn-outline:hover {
          background: white;
          color: var(--bs-primary);
        }

        /* Stats Section */
        .stats-section {
          background: #f8f9fa;
          transform-style: preserve-3d;
        }

        .stat-card-3d {
          background: white;
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          transform-style: preserve-3d;
          transition: all 0.5s ease;
          cursor: pointer;
          opacity: 0;
          animation: slideInUp 1s ease-out forwards;
        }

        .stat-card-3d:hover {
          transform: rotateY(15deg) rotateX(10deg) translateZ(20px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
        }

        .stat-icon {
          margin-bottom: 1rem;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--bs-primary);
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: #6c757d;
          font-weight: 500;
        }

        /* Features Section */
        .features-section {
          background: white;
          transform-style: preserve-3d;
        }

        .section-title {
          font-size: 3rem;
          font-weight: 800;
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .section-subtitle {
          font-size: 1.2rem;
          color: #6c757d;
          max-width: 600px;
          margin: 0 auto;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }

        .feature-card-3d {
          background: white;
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          transform-style: preserve-3d;
          transition: all 0.5s ease;
          cursor: pointer;
          opacity: 0;
          animation: slideInUp 1s ease-out forwards;
        }

        .feature-card-3d:hover {
          transform: rotateY(20deg) rotateX(15deg) translateZ(30px);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
        }

        .feature-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          margin: 0 auto 1.5rem;
          font-size: 2rem;
        }

        .feature-title {
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #2c3e50;
        }

        .feature-description {
          color: #6c757d;
          line-height: 1.6;
        }

        /* CTA Section */
        .cta-section {
          background: var(--bs-primary);
          color: white;
          transform-style: preserve-3d;
        }

        .cta-title {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
        }

        .cta-description {
          font-size: 1.2rem;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto;
        }

        .btn-3d.btn-warning {
          background: #ffc107;
          color: #000;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }

        /* Animations */
        .hero-visible .hero-content > * {
          animation: slideInUp 1s ease-out forwards;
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
          .hero-title {
            font-size: 2.5rem;
          }
          
          .title-line.highlight {
            font-size: 3rem;
          }
          
          .features-grid {
            grid-template-columns: 1fr;
          }
          
          .section-title {
            font-size: 2.5rem;
          }
          
          .cta-title {
            font-size: 2.5rem;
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

export default HomePage3D;
