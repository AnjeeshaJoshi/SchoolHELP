import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaTwitter, FaFacebook, FaLinkedin, FaInstagram, FaHeart, FaRocket, FaLightbulb, FaStar, FaGraduationCap, FaUsers, FaHandshake } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const footerLinks = {
    platform: [
      { name: 'How It Works', href: '/#how-it-works', icon: FaRocket },
      { name: 'Features', href: '/#features', icon: FaStar },
      { name: 'Pricing', href: '/pricing', icon: FaGraduationCap },
      { name: 'Success Stories', href: '/stories', icon: FaUsers }
    ],
    resources: [
      { name: 'Help Center', href: '/help', icon: FaLightbulb },
      { name: 'Blog', href: '/blog', icon: FaStar },
      { name: 'Resource Library', href: '/resources', icon: FaGraduationCap },
      { name: 'Volunteer Guide', href: '/volunteer-guide', icon: FaHandshake }
    ],
    company: [
      { name: 'About Us', href: '/about', icon: FaUsers },
      { name: 'Our Mission', href: '/mission', icon: FaStar },
      { name: 'Team', href: '/team', icon: FaHandshake },
      { name: 'Careers', href: '/careers', icon: FaRocket }
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Cookie Policy', href: '/cookies' },
      { name: 'GDPR', href: '/gdpr' }
    ]
  };

  const socialLinks = [
    { name: 'Twitter', icon: FaTwitter, href: 'https://twitter.com/schoolhelp', color: '#1DA1F2' },
    { name: 'Facebook', icon: FaFacebook, href: 'https://facebook.com/schoolhelp', color: '#4267B2' },
    { name: 'LinkedIn', icon: FaLinkedin, href: 'https://linkedin.com/company/schoolhelp', color: '#0077B5' },
    { name: 'Instagram', icon: FaInstagram, href: 'https://instagram.com/schoolhelp', color: '#E4405F' }
  ];

  return (
    <footer className="position-relative overflow-hidden">
      {/* Background with animated gradient */}
      <div className="position-absolute w-100 h-100 top-0 start-0 animated-gradient" 
           style={{
             background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%)',
             backgroundSize: '400% 400%',
             zIndex: -1
           }}>
      </div>
      
      {/* Animated floating background elements */}
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{zIndex: -1}}>
        <div className="floating-element" style={{top: '10%', left: '5%', animationDelay: '0s'}}>
          <FaRocket size={60} className="text-white" />
        </div>
        <div className="floating-element" style={{top: '20%', right: '10%', animationDelay: '2s'}}>
          <FaLightbulb size={50} className="text-white" />
        </div>
        <div className="floating-element" style={{bottom: '30%', left: '15%', animationDelay: '4s'}}>
          <FaStar size={40} className="text-white" />
        </div>
        <div className="floating-element" style={{top: '60%', right: '20%', animationDelay: '1s'}}>
          <FaGraduationCap size={45} className="text-white" />
        </div>
        <div className="floating-element" style={{bottom: '20%', right: '30%', animationDelay: '3s'}}>
          <FaUsers size={35} className="text-white" />
        </div>
      </div>

      <div className="container position-relative" style={{zIndex: 1}}>
        {/* Main Footer Content with slide-in animations */}
        <div className={`row g-5 py-5 ${isVisible ? 'slide-in' : 'slide-out'}`}>
          {/* Brand Section with fade-in-up animation */}
          <div className="col-lg-4 col-md-6 fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="d-flex align-items-center mb-4">
              <div className="brand-logo bg-white bg-opacity-20 backdrop-blur rounded-3 d-flex align-items-center justify-content-center me-3 p-3 pulse-glow" 
                   style={{backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)'}}>
                <span className="text-white fw-bold fs-2">S</span>
              </div>
              <div>
                <span className="fs-3 fw-bold text-white d-block slide-in-right" style={{animationDelay: '0.4s'}}>SchoolHelp</span>
                <span className="text-white-50 small slide-in-right" style={{animationDelay: '0.6s'}}>Empowering Education</span>
              </div>
            </div>
            <p className="text-white-75 mb-4 lh-lg slide-in-up" style={{fontSize: '1.1rem', animationDelay: '0.8s'}}>
              Connecting schools with amazing volunteers to create better educational experiences 
              for students everywhere. Together, we're building stronger communities through education.
            </p>
            
            {/* Social Links with staggered bounce animations */}
            <div className="d-flex gap-3 mb-4">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-flex align-items-center justify-content-center rounded-circle text-white text-decoration-none social-icon bounce-in"
                  style={{
                    width: '50px', 
                    height: '50px', 
                    backgroundColor: social.color,
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                    animationDelay: `${1 + index * 0.1}s`
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-5px) scale(1.1) rotate(5deg)';
                    e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0) scale(1) rotate(0deg)';
                    e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                  }}
                  aria-label={social.name}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Platform Links with slide-in-left animation */}
          <div className="col-lg-2 col-md-6 slide-in-left" style={{animationDelay: '0.3s'}}>
            <h5 className="fw-bold text-white mb-4 d-flex align-items-center">
              <span className="section-icon bg-white bg-opacity-20 rounded-circle d-flex align-items-center justify-content-center me-2 pulse-glow" 
                    style={{width: '30px', height: '30px'}}>
                <FaRocket size={16} className="text-white" />
              </span>
              Platform
            </h5>
            <ul className="list-unstyled">
              {footerLinks.platform.map((link, index) => (
                <li key={link.name} className="mb-3">
                  <a
                    href={link.href}
                    className="text-white-75 text-decoration-none d-flex align-items-center footer-link slide-in-left"
                    style={{
                      transition: 'all 0.3s ease',
                      animationDelay: `${0.5 + index * 0.1}s`
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#fff';
                      e.target.style.transform = 'translateX(5px) scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = 'rgba(255,255,255,0.75)';
                      e.target.style.transform = 'translateX(0) scale(1)';
                    }}
                  >
                    <span className="link-bullet bg-white bg-opacity-20 rounded-circle me-2 pulse-glow" 
                          style={{width: '6px', height: '6px'}}></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links with slide-in-left animation */}
          <div className="col-lg-2 col-md-6 slide-in-left" style={{animationDelay: '0.4s'}}>
            <h5 className="fw-bold text-white mb-4 d-flex align-items-center">
              <span className="section-icon bg-white bg-opacity-20 rounded-circle d-flex align-items-center justify-content-center me-2 pulse-glow" 
                    style={{width: '30px', height: '30px'}}>
                <FaLightbulb size={16} className="text-white" />
              </span>
              Resources
            </h5>
            <ul className="list-unstyled">
              {footerLinks.resources.map((link, index) => (
                <li key={link.name} className="mb-3">
                  <a
                    href={link.href}
                    className="text-white-75 text-decoration-none d-flex align-items-center footer-link slide-in-left"
                    style={{
                      transition: 'all 0.3s ease',
                      animationDelay: `${0.6 + index * 0.1}s`
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#fff';
                      e.target.style.transform = 'translateX(5px) scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = 'rgba(255,255,255,0.75)';
                      e.target.style.transform = 'translateX(0) scale(1)';
                    }}
                  >
                    <span className="link-bullet bg-white bg-opacity-20 rounded-circle me-2 pulse-glow" 
                          style={{width: '6px', height: '6px'}}></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links with slide-in-left animation */}
          <div className="col-lg-2 col-md-6 slide-in-left" style={{animationDelay: '0.5s'}}>
            <h5 className="fw-bold text-white mb-4 d-flex align-items-center">
              <span className="section-icon bg-white bg-opacity-20 rounded-circle d-flex align-items-center justify-content-center me-2 pulse-glow" 
                    style={{width: '30px', height: '30px'}}>
                <FaStar size={16} className="text-white" />
              </span>
              Company
            </h5>
            <ul className="list-unstyled">
              {footerLinks.company.map((link, index) => (
                <li key={link.name} className="mb-3">
                  <a
                    href={link.href}
                    className="text-white-75 text-decoration-none d-flex align-items-center footer-link slide-in-left"
                    style={{
                      transition: 'all 0.3s ease',
                      animationDelay: `${0.7 + index * 0.1}s`
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#fff';
                      e.target.style.transform = 'translateX(5px) scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = 'rgba(255,255,255,0.75)';
                      e.target.style.transform = 'translateX(0) scale(1)';
                    }}
                  >
                    <span className="link-bullet bg-white bg-opacity-20 rounded-circle me-2 pulse-glow" 
                          style={{width: '6px', height: '6px'}}></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup with scale-in animation */}
        <div className={`border-top border-white border-opacity-25 mt-4 pt-5 ${isVisible ? 'scale-in' : 'scale-out'}`} style={{animationDelay: '0.8s'}}>
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-6">
              <div className="text-center">
                <h4 className="fw-bold text-white mb-3 slide-in-up" style={{animationDelay: '1s'}}>
                  🚀 Stay Updated with SchoolHelp
                </h4>
                <p className="text-white-75 mb-4 slide-in-up" style={{animationDelay: '1.2s'}}>
                  Get the latest news, educational tips, and volunteer opportunities delivered to your inbox.
                </p>
                <div className="input-group input-group-lg shadow-lg slide-in-up" style={{animationDelay: '1.4s'}}>
                  <input
                    type="email"
                    className="form-control border-0 py-3 newsletter-input"
                    placeholder="Enter your email address"
                    style={{borderRadius: '50px 0 0 50px'}}
                  />
                  <button className="btn btn-warning px-4 fw-bold newsletter-btn pulse-glow" 
                          style={{borderRadius: '0 50px 50px 0'}}>
                    Subscribe Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section with fade-in animation */}
        <div className={`border-top border-white border-opacity-25 mt-5 pt-5 ${isVisible ? 'fade-in' : 'fade-out'}`} style={{animationDelay: '1.6s'}}>
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="text-white-75 mb-0 slide-in-left">
                &copy; {currentYear} <span className="fw-bold">SchoolHelp</span>. All rights reserved.
              </p>
            </div>
            
            <div className="col-md-6">
              <div className="d-flex justify-content-md-end gap-4">
                {footerLinks.legal.map((link, index) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-white-75 text-decoration-none small fw-medium slide-in-right"
                    style={{
                      transition: 'color 0.3s ease',
                      animationDelay: `${1.8 + index * 0.1}s`
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#fff'}
                    onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.75)'}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
          
          {/* Made with love section with heartbeat animation */}
          <div className="text-center mt-4 slide-in-up" style={{animationDelay: '2s'}}>
            <p className="text-white-75 small mb-0">
              Made with <FaHeart className="text-danger mx-1 heartbeat" /> 
              for better education by the SchoolHelp team
            </p>
          </div>
        </div>
      </div>

      {/* Enhanced CSS animations */}
      <style jsx>{`
        /* Animated gradient background */
        .animated-gradient {
          animation: gradientShift 8s ease infinite;
        }
        
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        /* Floating elements animation */
        .floating-element {
          position: absolute;
          opacity: 0.1;
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(5deg); }
          66% { transform: translateY(10px) rotate(-5deg); }
        }
        
        /* Slide-in animations */
        .slide-in {
          animation: slideInUp 1s ease-out forwards;
        }
        
        .slide-out {
          opacity: 0;
          transform: translateY(50px);
        }
        
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        /* Fade-in animations */
        .fade-in {
          animation: fadeIn 1s ease-out forwards;
        }
        
        .fade-out {
          opacity: 0;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        /* Slide-in-left animation */
        .slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
          opacity: 0;
          transform: translateX(-30px);
        }
        
        @keyframes slideInLeft {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        /* Slide-in-right animation */
        .slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
          opacity: 0;
          transform: translateX(30px);
        }
        
        @keyframes slideInRight {
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        /* Slide-in-up animation */
        .slide-in-up {
          animation: slideInUp 0.8s ease-out forwards;
          opacity: 0;
          transform: translateY(30px);
        }
        
        /* Scale-in animation */
        .scale-in {
          animation: scaleIn 0.8s ease-out forwards;
        }
        
        .scale-out {
          opacity: 0;
          transform: scale(0.8);
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        /* Bounce-in animation for social icons */
        .bounce-in {
          animation: bounceIn 0.8s ease-out forwards;
          opacity: 0;
          transform: scale(0.3);
        }
        
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        /* Pulse glow effect */
        .pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }
        
        @keyframes pulseGlow {
          0%, 100% {
            box-shadow: 0 0 5px rgba(255,255,255,0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(255,255,255,0.6);
          }
        }
        
        /* Enhanced heartbeat animation */
        .heartbeat {
          animation: heartbeat 1.5s ease-in-out infinite;
          color: #dc3545;
        }
        
        @keyframes heartbeat {
          0% { transform: scale(1); }
          14% { transform: scale(1.3); }
          28% { transform: scale(1); }
          42% { transform: scale(1.3); }
          70% { transform: scale(1); }
        }
        
        /* Smooth hover transitions */
        .footer-link, .social-icon, .section-icon, .link-bullet {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        /* Newsletter input and button enhancements */
        .newsletter-input, .newsletter-btn {
          transition: all 0.3s ease;
        }
        
        .newsletter-input:focus {
          transform: scale(1.02);
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }
        
        .newsletter-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.2);
        }
      `}</style>
    </footer>
  );
};

export default Footer;

