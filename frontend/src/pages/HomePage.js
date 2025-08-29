import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaHandsHelping, FaBookOpen, FaUsers, FaChartLine, FaShieldAlt, FaRocket, FaLightbulb, FaStar, FaArrowRight, FaPlay, FaPause } from 'react-icons/fa';

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSection, setCurrentSection] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentSection((prev) => (prev + 1) % 4);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  const features = [
    {
      icon: <FaGraduationCap className="text-primary" size={48} />,
      title: 'Educational Support',
      description: 'Connect schools with qualified volunteers and resources to enhance student learning experiences.',
      color: 'primary',
      delay: 0.2
    },
    {
      icon: <FaHandsHelping className="text-success" size={48} />,
      title: 'Volunteer Opportunities',
      description: 'Find meaningful ways to contribute to education and make a difference in students\' lives.',
      color: 'success',
      delay: 0.4
    },
    {
      icon: <FaBookOpen className="text-info" size={48} />,
      title: 'Resource Library',
      description: 'Access a comprehensive collection of educational materials, worksheets, and learning tools.',
      color: 'info',
      delay: 0.6
    },
    {
      icon: <FaUsers className="text-warning" size={48} />,
      title: 'Community Building',
      description: 'Build strong connections between schools, volunteers, and students in your community.',
      color: 'warning',
      delay: 0.8
    },
    {
      icon: <FaChartLine className="text-primary" size={48} />,
      title: 'Progress Tracking',
      description: 'Monitor student progress and volunteer impact through comprehensive analytics and reporting.',
      color: 'primary',
      delay: 1.0
    },
    {
      icon: <FaShieldAlt className="text-danger" size={48} />,
      title: 'Safe & Secure',
      description: 'Verified volunteers and secure platform ensure safe interactions for all participants.',
      color: 'danger',
      delay: 1.2
    }
  ];

  const stats = [
    { number: '500+', label: 'Schools Connected', icon: FaGraduationCap, color: 'primary' },
    { number: '2,000+', label: 'Volunteers', icon: FaHandsHelping, color: 'success' },
    { number: '10,000+', label: 'Students Helped', icon: FaUsers, color: 'info' },
    { number: '5,000+', label: 'Resources Shared', icon: FaBookOpen, color: 'warning' }
  ];

  const steps = [
    {
      number: '1',
      title: 'Schools Post Requests',
      description: 'Administrators and teachers post help requests for volunteers, resources, or specific educational needs.',
      icon: FaGraduationCap,
      color: 'primary',
      delay: 0.3
    },
    {
      number: '2',
      title: 'Volunteers Apply',
      description: 'Qualified volunteers browse available opportunities and apply to help with their expertise and skills.',
      icon: FaHandsHelping,
      color: 'success',
      delay: 0.6
    },
    {
      number: '3',
      title: 'Students Benefit',
      description: 'Students receive enhanced educational support, resources, and mentorship to improve their learning outcomes.',
      icon: FaUsers,
      color: 'info',
      delay: 0.9
    }
  ];

  return (
    <div className="homepage-3d">
      {/* Hero Section with 3D Parallax */}
      <section className={`hero-section ${isVisible ? 'hero-visible' : ''}`}>
        <div className="hero-background">
          <div className="floating-shapes">
            <div className="shape shape-1" style={{animationDelay: '0s'}}>
              <FaRocket size={40} />
            </div>
            <div className="shape shape-2" style={{animationDelay: '2s'}}>
              <FaLightbulb size={35} />
            </div>
            <div className="shape shape-3" style={{animationDelay: '4s'}}>
              <FaStar size={30} />
            </div>
            <div className="shape shape-4" style={{animationDelay: '1s'}}>
              <FaGraduationCap size={45} />
            </div>
            <div className="shape shape-5" style={{animationDelay: '3s'}}>
              <FaUsers size={25} />
            </div>
          </div>
        </div>
        
        <div className="container position-relative">
          <div className="hero-content text-center">
            <div className="hero-logo mb-4" style={{animationDelay: '0.2s'}}>
              <div className="logo-3d">
                <div className="logo-front">
                  <FaGraduationCap size={80} className="text-warning" />
                </div>
                <div className="logo-back"></div>
                <div className="logo-left"></div>
                <div className="logo-right"></div>
                <div className="logo-top"></div>
                <div className="logo-bottom"></div>
              </div>
            </div>
            
            <h1 className="hero-title mb-4" style={{animationDelay: '0.4s'}}>
              <span className="title-line">Connecting Schools with</span>
              <span className="title-line highlight">Amazing Volunteers</span>
            </h1>
            
            <p className="hero-description mb-5" style={{animationDelay: '0.6s'}}>
              SchoolHelp bridges the gap between schools in need and volunteers who want to make a difference. 
              Together, we're building stronger educational communities.
            </p>
            
            <div className="hero-buttons" style={{animationDelay: '0.8s'}}>
              <Link to="/register" className="btn btn-3d btn-primary btn-lg me-3">
                <span className="btn-content">
                  <FaRocket className="me-2" />
                  Get Started Today
                </span>
                <span className="btn-shadow"></span>
              </Link>
              <Link to="/login" className="btn btn-3d btn-outline btn-lg">
                <span className="btn-content">
                  Sign In
                </span>
                <span className="btn-shadow"></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with 3D Cards */}
      <section className="stats-section py-5">
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className={`stat-card-3d stat-card-${stat.color}`} style={{animationDelay: `${0.2 + index * 0.1}s`}}>
                  <div className="card-3d-front">
                    <div className="stat-icon">
                      <stat.icon size={40} className={`text-${stat.color}`} />
                    </div>
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                  <div className="card-3d-back"></div>
                  <div className="card-3d-left"></div>
                  <div className="card-3d-right"></div>
                  <div className="card-3d-top"></div>
                  <div className="card-3d-bottom"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section with 3D Grid */}
      <section className="features-section py-5">
        <div className="container">
          <div className="section-header text-center mb-5" style={{animationDelay: '0.3s'}}>
            <h2 className="section-title">Why Choose SchoolHelp?</h2>
            <p className="section-subtitle">
              Our platform provides comprehensive solutions for schools, volunteers, and students, 
              creating a seamless educational support ecosystem.
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className={`feature-card-3d feature-${feature.color}`} 
                   style={{animationDelay: feature.delay + 's'}}>
                <div className="feature-content">
                  <div className="feature-icon-wrapper">
                    <div className="feature-icon-3d">
                      {feature.icon}
                    </div>
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                  <div className="feature-hover-effect">
                    <FaArrowRight className="arrow-icon" />
                  </div>
                </div>
                <div className="feature-shadow"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section with 3D Timeline */}
      <section className="how-it-works-section py-5">
        <div className="container">
          <div className="section-header text-center mb-5" style={{animationDelay: '0.3s'}}>
            <h2 className="section-title">How SchoolHelp Works</h2>
            <p className="section-subtitle">
              Simple steps to connect schools with volunteers and resources
            </p>
          </div>

          <div className="timeline-3d">
            {steps.map((step, index) => (
              <div key={index} className={`timeline-item timeline-${step.color}`} 
                   style={{animationDelay: step.delay + 's'}}>
                <div className="timeline-marker">
                  <div className="marker-3d">
                    <div className="marker-front">{step.number}</div>
                    <div className="marker-back"></div>
                    <div className="marker-left"></div>
                    <div className="marker-right"></div>
                    <div className="marker-top"></div>
                    <div className="marker-bottom"></div>
                  </div>
                </div>
                <div className="timeline-content">
                  <div className="timeline-icon">
                    <step.icon size={24} className={`text-${step.color}`} />
                  </div>
                  <h3 className="timeline-title">{step.title}</h3>
                  <p className="timeline-description">{step.description}</p>
                </div>
                {index < steps.length - 1 && <div className="timeline-connector"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with 3D Elements */}
      <section className="cta-section py-5">
        <div className="container">
          <div className="cta-content text-center">
            <div className="cta-3d-element mb-4" style={{animationDelay: '0.3s'}}>
              <div className="cta-cube">
                <div className="cube-face cube-front">
                  <FaRocket size={60} className="text-warning" />
                </div>
                <div className="cube-face cube-back"></div>
                <div className="cube-face cube-left"></div>
                <div className="cube-face cube-right"></div>
                <div className="cube-face cube-top"></div>
                <div className="cube-face cube-bottom"></div>
              </div>
            </div>
            
            <h2 className="cta-title mb-4" style={{animationDelay: '0.5s'}}>
              Ready to Make a Difference?
            </h2>
            <p className="cta-description mb-5" style={{animationDelay: '0.7s'}}>
              Join thousands of educators, volunteers, and students who are already using SchoolHelp 
              to create better educational experiences.
            </p>
            
            <div className="cta-buttons" style={{animationDelay: '0.9s'}}>
              <Link to="/register" className="btn btn-3d btn-warning btn-lg me-3">
                <span className="btn-content">
                  Join SchoolHelp
                </span>
                <span className="btn-shadow"></span>
              </Link>
              <button className="btn btn-3d btn-outline btn-lg" onClick={() => setCurrentSection(0)}>
                <span className="btn-content">
                  {isPlaying ? <FaPause /> : <FaPlay />} Learn More
                </span>
                <span className="btn-shadow"></span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA with 3D Design */}
      <section className="footer-cta-section py-5">
        <div className="container">
          <div className="footer-cta-content text-center">
            <div className="cta-3d-panel mb-4" style={{animationDelay: '0.3s'}}>
              <div className="panel-3d">
                <div className="panel-front">
                  <h3 className="panel-title">Have Questions?</h3>
                  <p className="panel-text">Our team is here to help you get started with SchoolHelp</p>
                </div>
                <div className="panel-back"></div>
                <div className="panel-left"></div>
                <div className="panel-right"></div>
                <div className="panel-top"></div>
                <div className="panel-bottom"></div>
              </div>
            </div>
            
            <Link to="/contact" className="btn btn-3d btn-primary btn-lg" style={{animationDelay: '0.5s'}}>
              <span className="btn-content">Contact Us</span>
              <span className="btn-shadow"></span>
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced 3D CSS Animations */}
      <style jsx>{`
        .homepage-3d {
          perspective: 1000px;
          overflow-x: hidden;
        }

        /* Hero Section 3D Effects */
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

        .shape-1 { top: 10%; left: 5%; }
        .shape-2 { top: 20%; right: 10%; }
        .shape-3 { bottom: 30%; left: 15%; }
        .shape-4 { top: 60%; right: 20%; }
        .shape-5 { bottom: 20%; right: 30%; }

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
          z-index: 2;
        }

        .hero-logo {
          transform: translateZ(50px);
        }

        .logo-3d {
          position: relative;
          width: 120px;
          height: 120px;
          margin: 0 auto;
          transform-style: preserve-3d;
          animation: logoRotate 20s linear infinite;
        }

        .logo-front, .logo-back, .logo-left, .logo-right, .logo-top, .logo-bottom {
          position: absolute;
          width: 120px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
        }

        .logo-front { transform: translateZ(60px); }
        .logo-back { transform: translateZ(-60px) rotateY(180deg); }
        .logo-left { transform: translateX(-60px) rotateY(-90deg); }
        .logo-right { transform: translateX(60px) rotateY(90deg); }
        .logo-top { transform: translateY(-60px) rotateX(90deg); }
        .logo-bottom { transform: translateY(60px) rotateX(-90deg); }

        @keyframes logoRotate {
          0% { transform: rotateY(0deg) rotateX(0deg); }
          100% { transform: rotateY(360deg) rotateX(360deg); }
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

        .btn-content {
          position: relative;
          z-index: 2;
          display: inline-block;
          padding: 1rem 2rem;
          background: var(--bs-primary);
          color: white;
          border-radius: 50px;
          font-weight: 600;
          transform: translateZ(5px);
        }

        .btn-shadow {
          position: absolute;
          top: 5px;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 50px;
          transform: translateZ(-5px);
        }

        .btn-outline .btn-content {
          background: transparent;
          border: 2px solid white;
          color: white;
        }

        .btn-outline:hover .btn-content {
          background: white;
          color: var(--bs-primary);
        }

        /* Stats Section 3D Cards */
        .stats-section {
          background: #f8f9fa;
          transform-style: preserve-3d;
        }

        .stat-card-3d {
          position: relative;
          height: 200px;
          transform-style: preserve-3d;
          transition: all 0.5s ease;
          cursor: pointer;
        }

        .stat-card-3d:hover {
          transform: rotateY(15deg) rotateX(10deg) translateZ(20px);
        }

        .card-3d-front, .card-3d-back, .card-3d-left, .card-3d-right, .card-3d-top, .card-3d-bottom {
          position: absolute;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: white;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .card-3d-front { transform: translateZ(25px); }
        .card-3d-back { transform: translateZ(-25px) rotateY(180deg); }
        .card-3d-left { transform: translateX(-25px) rotateY(-90deg); }
        .card-3d-right { transform: translateX(25px) rotateY(90deg); }
        .card-3d-top { transform: translateY(-25px) rotateX(90deg); }
        .card-3d-bottom { transform: translateY(25px) rotateX(-90deg); }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          margin: 0.5rem 0;
        }

        .stat-label {
          font-size: 0.9rem;
          color: #6c757d;
          text-align: center;
        }

        /* Features Section 3D Grid */
        .features-section {
          background: white;
          transform-style: preserve-3d;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          transform-style: preserve-3d;
        }

        .feature-card-3d {
          position: relative;
          height: 300px;
          transform-style: preserve-3d;
          transition: all 0.5s ease;
          cursor: pointer;
        }

        .feature-card-3d:hover {
          transform: rotateY(20deg) rotateX(15deg) translateZ(30px);
        }

        .feature-content {
          position: relative;
          width: 100%;
          height: 100%;
          background: white;
          border-radius: 20px;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          transform: translateZ(20px);
        }

        .feature-icon-wrapper {
          margin-bottom: 1.5rem;
        }

        .feature-icon-3d {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 2rem;
          transform: translateZ(10px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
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

        .feature-hover-effect {
          position: absolute;
          bottom: 1rem;
          right: 1rem;
          opacity: 0;
          transition: all 0.3s ease;
        }

        .feature-card-3d:hover .feature-hover-effect {
          opacity: 1;
          transform: translateX(5px);
        }

        .arrow-icon {
          color: var(--bs-primary);
          font-size: 1.2rem;
        }

        .feature-shadow {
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

        /* Timeline 3D */
        .how-it-works-section {
          background: #f8f9fa;
          transform-style: preserve-3d;
        }

        .timeline-3d {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          transform-style: preserve-3d;
        }

        .timeline-item {
          position: relative;
          margin-bottom: 3rem;
          transform-style: preserve-3d;
          opacity: 0;
          animation: slideInLeft 1s ease-out forwards;
        }

        .timeline-marker {
          position: absolute;
          left: 50%;
          top: 0;
          transform: translateX(-50%);
          z-index: 2;
        }

        .marker-3d {
          position: relative;
          width: 60px;
          height: 60px;
          transform-style: preserve-3d;
          animation: markerFloat 3s ease-in-out infinite;
        }

        .marker-front, .marker-back, .marker-left, .marker-right, .marker-top, .marker-bottom {
          position: absolute;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bs-primary);
          color: white;
          font-weight: 800;
          font-size: 1.5rem;
          border-radius: 50%;
        }

        .marker-front { transform: translateZ(30px); }
        .marker-back { transform: translateZ(-30px) rotateY(180deg); }
        .marker-left { transform: translateX(-30px) rotateY(-90deg); }
        .marker-right { transform: translateX(30px) rotateY(90deg); }
        .marker-top { transform: translateY(-30px) rotateX(90deg); }
        .marker-bottom { transform: translateY(30px) rotateX(-90deg); }

        @keyframes markerFloat {
          0%, 100% { transform: translateY(0px) rotateY(0deg); }
          50% { transform: translateY(-10px) rotateY(180deg); }
        }

        .timeline-content {
          background: white;
          padding: 2rem;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          margin-left: 4rem;
          transform: translateZ(10px);
          position: relative;
        }

        .timeline-icon {
          position: absolute;
          top: -20px;
          left: -20px;
          width: 40px;
          height: 40px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .timeline-title {
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #2c3e50;
        }

        .timeline-description {
          color: #6c757d;
          line-height: 1.6;
        }

        .timeline-connector {
          position: absolute;
          left: 50%;
          top: 60px;
          width: 2px;
          height: 60px;
          background: var(--bs-primary);
          transform: translateX(-50%);
        }

        /* CTA Section 3D */
        .cta-section {
          background: var(--bs-primary);
          color: white;
          transform-style: preserve-3d;
        }

        .cta-3d-element {
          transform-style: preserve-3d;
        }

        .cta-cube {
          position: relative;
          width: 120px;
          height: 120px;
          margin: 0 auto;
          transform-style: preserve-3d;
          animation: cubeRotate 15s linear infinite;
        }

        .cube-face {
          position: absolute;
          width: 120px;
          height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
        }

        .cube-front { transform: translateZ(60px); }
        .cube-back { transform: translateZ(-60px) rotateY(180deg); }
        .cube-left { transform: translateX(-60px) rotateY(-90deg); }
        .cube-right { transform: translateX(60px) rotateY(90deg); }
        .cube-top { transform: translateY(-60px) rotateX(90deg); }
        .cube-bottom { transform: translateY(60px) rotateX(-90deg); }

        @keyframes cubeRotate {
          0% { transform: rotateX(0deg) rotateY(0deg); }
          100% { transform: rotateX(360deg) rotateY(360deg); }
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

        /* Footer CTA 3D Panel */
        .footer-cta-section {
          background: #2c3e50;
          color: white;
          transform-style: preserve-3d;
        }

        .cta-3d-panel {
          transform-style: preserve-3d;
        }

        .panel-3d {
          position: relative;
          width: 400px;
          height: 200px;
          margin: 0 auto;
          transform-style: preserve-3d;
          animation: panelFloat 4s ease-in-out infinite;
        }

        .panel-front, .panel-back, .panel-left, .panel-right, .panel-top, .panel-bottom {
          position: absolute;
          width: 400px;
          height: 200px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border-radius: 20px;
        }

        .panel-front { transform: translateZ(25px); }
        .panel-back { transform: translateZ(-25px) rotateY(180deg); }
        .panel-left { transform: translateX(-25px) rotateY(-90deg); }
        .panel-right { transform: translateX(25px) rotateY(90deg); }
        .panel-top { transform: translateY(-25px) rotateX(90deg); }
        .panel-bottom { transform: translateY(25px) rotateX(-90deg); }

        @keyframes panelFloat {
          0%, 100% { transform: translateY(0px) rotateY(0deg); }
          50% { transform: translateY(-15px) rotateY(5deg); }
        }

        .panel-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .panel-text {
          font-size: 1.1rem;
          opacity: 0.9;
          text-align: center;
        }

        /* Animation Classes */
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
            transform: translateY(0) translateZ(var(--z, 0));
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px) translateZ(0);
          }
          to {
            opacity: 1;
            transform: translateX(0) translateZ(0);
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
          
          .timeline-content {
            margin-left: 2rem;
          }
          
          .panel-3d {
            width: 300px;
            height: 150px;
          }
          
          .panel-front, .panel-back, .panel-left, .panel-right, .panel-top, .panel-bottom {
            width: 300px;
            height: 150px;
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

export default HomePage;

