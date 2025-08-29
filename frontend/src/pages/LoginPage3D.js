import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGraduationCap, FaRocket, FaLightbulb } from 'react-icons/fa';
import LoadingSpinner from '../components/common/LoadingSpinner';

const LoginPage3D = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simple validation
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 2000);
  };

  const demoAccounts = [
    { role: 'Student', email: 'student@demo.com', password: 'demo123', color: 'primary' },
    { role: 'Volunteer', email: 'volunteer@demo.com', password: 'demo123', color: 'success' },
    { role: 'Admin', email: 'admin@demo.com', password: 'demo123', color: 'warning' }
  ];

  return (
    <div className="login-page-3d">
      {/* Background with 3D Elements */}
      <div className="background-3d">
        <div className="floating-elements">
          <div className="element element-1">
            <FaGraduationCap size={60} />
          </div>
          <div className="element element-2">
            <FaRocket size={50} />
          </div>
          <div className="element element-3">
            <FaLightbulb size={45} />
          </div>
          <div className="element element-4">
            <FaUser size={40} />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className={`login-card-3d ${isVisible ? 'card-visible' : ''}`}>
              {/* Card Header with 3D Logo */}
              <div className="card-header-3d text-center mb-4">
                <div className="logo-container-3d">
                  <div className="logo-3d">
                    <FaGraduationCap size={60} className="text-primary" />
                  </div>
                  <div className="logo-shadow"></div>
                </div>
                <h2 className="login-title">Welcome Back</h2>
                <p className="login-subtitle">Sign in to your SchoolHelp account</p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="login-form-3d">
                <div className="form-group-3d mb-4">
                  <label className="form-label-3d">
                    <FaEnvelope className="label-icon" />
                    Email Address
                  </label>
                  <div className="input-wrapper-3d">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`form-control-3d ${errors.email ? 'is-invalid' : ''}`}
                      placeholder="Enter your email"
                    />
                    <div className="input-border-3d"></div>
                    {errors.email && <div className="error-message-3d">{errors.email}</div>}
                  </div>
                </div>

                <div className="form-group-3d mb-4">
                  <label className="form-label-3d">
                    <FaLock className="label-icon" />
                    Password
                  </label>
                  <div className="input-wrapper-3d">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className={`form-control-3d ${errors.password ? 'is-invalid' : ''}`}
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      className="password-toggle-3d"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                    <div className="input-border-3d"></div>
                    {errors.password && <div className="error-message-3d">{errors.password}</div>}
                  </div>
                </div>

                <div className="form-options-3d mb-4">
                  <div className="form-check-3d">
                    <input type="checkbox" id="remember" className="form-check-input-3d" />
                    <label htmlFor="remember" className="form-check-label-3d">
                      Remember me
                    </label>
                  </div>
                  <Link to="/forgot-password" className="forgot-password-3d">
                    Forgot Password?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="btn btn-3d btn-primary btn-lg w-100 mb-4"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <LoadingSpinner size="sm" color="white" />
                  ) : (
                    <>
                      <FaUser className="me-2" />
                      Sign In
                    </>
                  )}
                </button>
              </form>

            

              {/* Sign Up Link */}
              <div className="signup-link-3d text-center">
                <p className="mb-0">
                  Don't have an account?{' '}
                  <Link to="/register" className="signup-btn-3d">
                    Sign up here
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3D CSS Styles */}
      <style jsx>{`
        .login-page-3d {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%);
          display: flex;
          align-items: center;
          perspective: 1000px;
          overflow: hidden;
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
          color: rgba(255, 255, 255, 0.1);
          animation: float3D 10s ease-in-out infinite;
        }

        .element-1 { top: 15%; left: 10%; animation-delay: 0s; }
        .element-2 { top: 25%; right: 15%; animation-delay: 2s; }
        .element-3 { bottom: 25%; left: 20%; animation-delay: 4s; }
        .element-4 { top: 70%; right: 25%; animation-delay: 6s; }

        @keyframes float3D {
          0%, 100% { 
            transform: translateZ(0px) translateY(0px) rotateX(0deg) rotateY(0deg); 
          }
          33% { 
            transform: translateZ(30px) translateY(-30px) rotateX(10deg) rotateY(10deg); 
          }
          66% { 
            transform: translateZ(15px) translateY(20px) rotateX(-5deg) rotateY(-5deg); 
          }
        }

        /* Login Card 3D */
        .login-card-3d {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-radius: 25px;
          padding: 3rem;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2);
          transform-style: preserve-3d;
          transform: translateZ(0);
          transition: all 0.5s ease;
          opacity: 0;
          animation: slideInUp 1s ease-out forwards;
          position: relative;
          z-index: 10;
        }

        .card-visible {
          opacity: 1;
        }

        .login-card-3d:hover {
          transform: translateZ(20px) rotateY(2deg) rotateX(2deg);
          box-shadow: 0 35px 70px rgba(0, 0, 0, 0.3);
        }

        /* Card Header 3D */
        .card-header-3d {
          transform-style: preserve-3d;
        }

        .logo-container-3d {
          position: relative;
          margin-bottom: 1.5rem;
          transform-style: preserve-3d;
        }

        .logo-3d {
          width: 100px;
          height: 100px;
          margin: 0 auto;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          transform: translateZ(30px);
          box-shadow: 0 15px 35px rgba(102, 126, 234, 0.4);
          animation: logoPulse 3s ease-in-out infinite;
        }

        .logo-shadow {
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%) translateZ(-20px);
          width: 80px;
          height: 20px;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 50%;
          filter: blur(10px);
        }

        @keyframes logoPulse {
          0%, 100% { transform: translateZ(30px) scale(1); }
          50% { transform: translateZ(30px) scale(1.05); }
        }

        .login-title {
          font-size: 2.5rem;
          font-weight: 800;
          color: #2c3e50;
          margin-bottom: 0.5rem;
          transform: translateZ(20px);
        }

        .login-subtitle {
          color: #6c757d;
          font-size: 1.1rem;
          transform: translateZ(15px);
        }

        /* Form 3D */
        .login-form-3d {
          transform-style: preserve-3d;
        }

        .form-group-3d {
          transform-style: preserve-3d;
        }

        .form-label-3d {
          display: flex;
          align-items: center;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 0.75rem;
          transform: translateZ(10px);
        }

        .label-icon {
          margin-right: 0.5rem;
          color: var(--bs-primary);
        }

        .input-wrapper-3d {
          position: relative;
          transform-style: preserve-3d;
        }

        .form-control-3d {
          width: 100%;
          padding: 1rem 1.5rem;
          border: 2px solid #e9ecef;
          border-radius: 15px;
          font-size: 1rem;
          background: rgba(255, 255, 255, 0.9);
          transition: all 0.3s ease;
          transform: translateZ(5px);
          position: relative;
          z-index: 15;
        }

        .form-control-3d:focus {
          outline: none;
          border-color: var(--bs-primary);
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
          transform: translateZ(10px);
        }

        .form-control-3d.is-invalid {
          border-color: #dc3545;
          box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
        }

        .input-border-3d {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--bs-primary);
          transition: width 0.3s ease;
          transform: translateZ(-5px);
        }

        .form-control-3d:focus + .input-border-3d {
          width: 100%;
        }

        .password-toggle-3d {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%) translateZ(10px);
          background: none;
          border: none;
          color: #6c757d;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        .password-toggle-3d:hover {
          background: rgba(102, 126, 234, 0.1);
          color: var(--bs-primary);
        }

        .error-message-3d {
          color: #dc3545;
          font-size: 0.875rem;
          margin-top: 0.5rem;
          transform: translateZ(5px);
        }

        /* Form Options 3D */
        .form-options-3d {
          display: flex;
          justify-content: space-between;
          align-items: center;
          transform: translateZ(10px);
        }

        .form-check-3d {
          display: flex;
          align-items: center;
        }

        .form-check-input-3d {
          margin-right: 0.5rem;
          transform: scale(1.2);
        }

        .form-check-label-3d {
          color: #6c757d;
          font-weight: 500;
        }

        .forgot-password-3d {
          color: var(--bs-primary);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .forgot-password-3d:hover {
          color: #5a6fd8;
          text-decoration: underline;
        }

        /* 3D Button */
        .btn-3d {
          position: relative;
          transform-style: preserve-3d;
          transition: all 0.3s ease;
          border: none;
          background: transparent;
          overflow: hidden;
        }

        .btn-3d:hover {
          transform: translateY(-3px) translateZ(15px);
        }

        .btn-3d.btn-primary {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          padding: 1rem 2rem;
          border-radius: 15px;
          font-weight: 600;
          font-size: 1.1rem;
          box-shadow: 0 15px 35px rgba(102, 126, 234, 0.4);
        }

        .btn-3d.btn-primary:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        /* Demo Accounts 3D */
        .demo-accounts-3d {
          background: rgba(248, 249, 250, 0.8);
          border-radius: 15px;
          padding: 1.5rem;
          transform: translateZ(10px);
        }

        .demo-title {
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 1rem;
          text-align: center;
        }

        .demo-grid {
          display: grid;
          gap: 1rem;
        }

        .demo-account {
          padding: 1rem;
          border-radius: 10px;
          text-align: center;
          transition: all 0.3s ease;
          cursor: pointer;
          transform: translateZ(5px);
        }

        .demo-account:hover {
          transform: translateZ(10px) scale(1.02);
        }

        .demo-primary { background: rgba(102, 126, 234, 0.1); border: 1px solid rgba(102, 126, 234, 0.3); }
        .demo-success { background: rgba(40, 167, 69, 0.1); border: 1px solid rgba(40, 167, 69, 0.3); }
        .demo-warning { background: rgba(255, 193, 7, 0.1); border: 1px solid rgba(255, 193, 7, 0.3); }

        .demo-role {
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .demo-email, .demo-password {
          font-size: 0.875rem;
          color: #6c757d;
          font-family: monospace;
        }

        /* Sign Up Link 3D */
        .signup-link-3d {
          transform: translateZ(10px);
        }

        .signup-btn-3d {
          color: var(--bs-primary);
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .signup-btn-3d:hover {
          color: #5a6fd8;
          text-decoration: underline;
        }

        /* Animations */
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
          .login-card-3d {
            padding: 2rem;
            margin: 1rem;
          }
          
          .login-title {
            font-size: 2rem;
          }
          
          .demo-grid {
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

export default LoginPage3D;
