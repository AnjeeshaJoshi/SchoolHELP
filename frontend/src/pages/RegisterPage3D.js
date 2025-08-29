import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGraduationCap, FaRocket, FaLightbulb, FaSchool, FaPhone, FaBookOpen, FaUsers } from 'react-icons/fa';
import LoadingSpinner from '../components/common/LoadingSpinner';

const RegisterPage3D = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    school: '',
    grade: '',
    subjects: [],
    password: '',
    confirmPassword: ''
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
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    if (errors.role) {
      setErrors(prev => ({
        ...prev,
        role: ''
      }));
    }
  };

  const handleSubjectToggle = (subject) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter(s => s !== subject)
        : [...prev.subjects, subject]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validation
    const newErrors = {};
    if (!selectedRole) newErrors.role = 'Please select a role';
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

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

  const roles = [
    { id: 'student', title: 'Student', icon: FaGraduationCap, color: 'primary' },
    { id: 'volunteer', title: 'Volunteer', icon: FaUsers, color: 'success' },
    { id: 'teacher', title: 'Teacher', icon: FaBookOpen, color: 'info' }
  ];

  const subjects = [
    'Mathematics', 'Science', 'English', 'History', 'Geography', 
    'Art', 'Music', 'Physical Education', 'Computer Science'
  ];

  const grades = [
    'Kindergarten', '1st Grade', '2nd Grade', '3rd Grade', '4th Grade',
    '5th Grade', '6th Grade', '7th Grade', '8th Grade', '9th Grade',
    '10th Grade', '11th Grade', '12th Grade'
  ];

  return (
    <div className="register-page-3d">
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
            <FaSchool size={40} />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className={`register-card-3d ${isVisible ? 'card-visible' : ''}`}>
              {/* Card Header with 3D Logo */}
              <div className="card-header-3d text-center mb-4">
                <div className="logo-container-3d">
                  <div className="logo-3d">
                    <FaGraduationCap size={60} className="text-primary" />
                  </div>
                  <div className="logo-shadow"></div>
                </div>
                <h2 className="register-title">Join SchoolHelp</h2>
                <p className="register-subtitle">Create your account and start making a difference</p>
              </div>

              {/* Registration Form */}
              <form onSubmit={handleSubmit} className="register-form-3d">
                {/* Role Selection */}
                <div className="form-group-3d mb-4">
                  <label className="form-label-3d">
                    <FaUser className="label-icon" />
                    I am a...
                  </label>
                  <div className="role-selection-3d">
                    {roles.map((role) => (
                      <button
                        key={role.id}
                        type="button"
                        className={`role-option-3d ${selectedRole === role.id ? 'selected' : ''}`}
                        onClick={() => handleRoleSelect(role.id)}
                      >
                        <div className={`role-icon role-${role.color}`}>
                          <role.icon size={24} />
                        </div>
                        <span className="role-title">{role.title}</span>
                      </button>
                    ))}
                  </div>
                  {errors.role && <div className="error-message-3d">{errors.role}</div>}
                </div>

                {/* Personal Information */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div className="form-group-3d">
                      <label className="form-label-3d">
                        <FaUser className="label-icon" />
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`form-control-3d ${errors.firstName ? 'is-invalid' : ''}`}
                        placeholder="Enter first name"
                      />
                      {errors.firstName && <div className="error-message-3d">{errors.firstName}</div>}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group-3d">
                      <label className="form-label-3d">
                        <FaUser className="label-icon" />
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`form-control-3d ${errors.lastName ? 'is-invalid' : ''}`}
                        placeholder="Enter last name"
                      />
                      {errors.lastName && <div className="error-message-3d">{errors.lastName}</div>}
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div className="form-group-3d">
                      <label className="form-label-3d">
                        <FaEnvelope className="label-icon" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`form-control-3d ${errors.email ? 'is-invalid' : ''}`}
                        placeholder="Enter email address"
                      />
                      {errors.email && <div className="error-message-3d">{errors.email}</div>}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group-3d">
                      <label className="form-label-3d">
                        <FaPhone className="label-icon" />
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="form-control-3d"
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>
                </div>

                {/* School Information (for Students) */}
                {selectedRole === 'student' && (
                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <div className="form-group-3d">
                        <label className="form-label-3d">
                          <FaSchool className="label-icon" />
                          School Name
                        </label>
                        <input
                          type="text"
                          name="school"
                          value={formData.school}
                          onChange={handleInputChange}
                          className="form-control-3d"
                          placeholder="Enter school name"
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group-3d">
                        <label className="form-label-3d">
                          <FaGraduationCap className="label-icon" />
                          Grade Level
                        </label>
                        <select
                          name="grade"
                          value={formData.grade}
                          onChange={handleInputChange}
                          className="form-control-3d"
                        >
                          <option value="">Select grade</option>
                          {grades.map((grade) => (
                            <option key={grade} value={grade}>{grade}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Subjects (for Students) */}
                {selectedRole === 'student' && (
                  <div className="form-group-3d mb-4">
                    <label className="form-label-3d">
                      <FaBookOpen className="label-icon" />
                      Subjects of Interest
                    </label>
                    <div className="subjects-grid-3d">
                      {subjects.map((subject) => (
                        <button
                          key={subject}
                          type="button"
                          className={`subject-chip-3d ${formData.subjects.includes(subject) ? 'selected' : ''}`}
                          onClick={() => handleSubjectToggle(subject)}
                        >
                          {subject}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Password Fields */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <div className="form-group-3d">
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
                          placeholder="Enter password"
                        />
                        <button
                          type="button"
                          className="password-toggle-3d"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                      {errors.password && <div className="error-message-3d">{errors.password}</div>}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group-3d">
                      <label className="form-label-3d">
                        <FaLock className="label-icon" />
                        Confirm Password
                      </label>
                      <div className="input-wrapper-3d">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          className={`form-control-3d ${errors.confirmPassword ? 'is-invalid' : ''}`}
                          placeholder="Confirm password"
                        />
                        <button
                          type="button"
                          className="password-toggle-3d"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                      {errors.confirmPassword && <div className="error-message-3d">{errors.confirmPassword}</div>}
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-3d btn-primary btn-lg w-100 mb-4"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <LoadingSpinner size="sm" color="white" />
                  ) : (
                    <>
                      <FaRocket className="me-2" />
                      Create Account
                    </>
                  )}
                </button>
              </form>

              {/* Sign In Link */}
              <div className="signin-link-3d text-center">
                <p className="mb-0">
                  Already have an account?{' '}
                  <Link to="/login" className="signin-btn-3d">
                    Sign in here
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3D CSS Styles */}
      <style jsx>{`
        .register-page-3d {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #4facfe 100%);
          display: flex;
          align-items: center;
          perspective: 1000px;
          overflow: hidden;
          padding: 2rem 0;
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

        /* Register Card 3D */
        .register-card-3d {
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

        .register-card-3d:hover {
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

        .register-title {
          font-size: 2.5rem;
          font-weight: 800;
          color: #2c3e50;
          margin-bottom: 0.5rem;
          transform: translateZ(20px);
        }

        .register-subtitle {
          color: #6c757d;
          font-size: 1.1rem;
          transform: translateZ(15px);
        }

        /* Form 3D */
        .register-form-3d {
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

        .error-message-3d {
          color: #dc3545;
          font-size: 0.875rem;
          margin-top: 0.5rem;
          transform: translateZ(5px);
        }

        /* Role Selection 3D */
        .role-selection-3d {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          transform: translateZ(10px);
        }

        .role-option-3d {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.5rem;
          background: #f8f9fa;
          border: 2px solid transparent;
          border-radius: 15px;
          cursor: pointer;
          transition: all 0.3s ease;
          transform: translateZ(5px);
          border: none;
        }

        .role-option-3d:hover {
          background: white;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          transform: translateZ(15px);
        }

        .role-option-3d.selected {
          border-color: var(--bs-primary);
          background: rgba(102, 126, 234, 0.1);
          transform: translateZ(20px);
          box-shadow: 0 15px 35px rgba(102, 126, 234, 0.2);
        }

        .role-icon {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          margin-bottom: 1rem;
        }

        .role-primary { background: linear-gradient(135deg, #667eea, #764ba2); }
        .role-success { background: linear-gradient(135deg, #28a745, #20c997); }
        .role-info { background: linear-gradient(135deg, #17a2b8, #6f42c1); }

        .role-title {
          font-weight: 600;
          color: #2c3e50;
          text-align: center;
        }

        /* Subjects Grid 3D */
        .subjects-grid-3d {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 0.75rem;
          transform: translateZ(10px);
        }

        .subject-chip-3d {
          padding: 0.75rem 1rem;
          background: #f8f9fa;
          border: 2px solid #e9ecef;
          border-radius: 25px;
          cursor: pointer;
          transition: all 0.3s ease;
          transform: translateZ(5px);
          border: none;
          font-size: 0.875rem;
          font-weight: 500;
          color: #6c757d;
        }

        .subject-chip-3d:hover {
          background: white;
          border-color: var(--bs-primary);
          color: var(--bs-primary);
          transform: translateZ(10px);
        }

        .subject-chip-3d.selected {
          background: var(--bs-primary);
          color: white;
          border-color: var(--bs-primary);
          transform: translateZ(15px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
        }

        /* Password Toggle 3D */
        .input-wrapper-3d {
          position: relative;
          transform-style: preserve-3d;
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

        /* Sign In Link 3D */
        .signin-link-3d {
          transform: translateZ(10px);
        }

        .signin-btn-3d {
          color: var(--bs-primary);
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .signin-btn-3d:hover {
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
          .register-card-3d {
            padding: 2rem;
            margin: 1rem;
          }
          
          .register-title {
            font-size: 2rem;
          }
          
          .role-selection-3d {
            grid-template-columns: 1fr;
          }
          
          .subjects-grid-3d {
            grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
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

export default RegisterPage3D;
