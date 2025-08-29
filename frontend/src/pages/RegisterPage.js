import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { FaEye, FaEyeSlash, FaUser, FaEnvelope, FaLock, FaSchool, FaGraduationCap } from 'react-icons/fa';
import LoadingSpinner from '../components/common/LoadingSpinner';

const RegisterPage = () => {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState('student');
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setError
  } = useForm();

  const password = watch('password');

  const onSubmit = async (data) => {
    if (data.password !== data.confirmPassword) {
      setError('confirmPassword', {
        type: 'manual',
        message: 'Passwords do not match'
      });
      return;
    }

    setIsLoading(true);
    try {
      const userData = {
        username: data.username,
        email: data.email,
        password: data.password,
        firstName: data.firstName,
        lastName: data.lastName,
        role: selectedRole,
        school: data.school || '',
        grade: data.grade || '',
        subjects: data.subjects ? data.subjects.split(',').map(s => s.trim()) : [],
        phone: data.phone || ''
      };

      const result = await registerUser(userData);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError('root', {
          type: 'manual',
          message: result.message
        });
      }
    } catch (error) {
      setError('root', {
        type: 'manual',
        message: 'An unexpected error occurred. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleRoleChange = (role) => {
    setSelectedRole(role);
  };

  return (
    <div className="min-vh-100 bg-light d-flex align-items-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="text-center mb-4">
              <div className="bg-primary rounded-3 d-flex align-items-center justify-content-center mx-auto mb-3" style={{width: '64px', height: '64px'}}>
                <span className="text-white fw-bold fs-2">S</span>
              </div>
              <h2 className="h3 fw-bold text-dark mb-2">
                Join SchoolHelp
              </h2>
              <p className="text-muted">
                Create your account and start making a difference
              </p>
            </div>

            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Role Selection */}
                  <div className="mb-4">
                    <label className="form-label fw-medium">I am a:</label>
                    <div className="row g-3">
                      {[
                        { value: 'student', label: 'Student', icon: '🎓' },
                        { value: 'volunteer', label: 'Volunteer', icon: '🤝' },
                        { value: 'admin', label: 'Admin', icon: '👑' }
                      ].map((role) => (
                        <div key={role.value} className="col-4">
                          <button
                            type="button"
                            onClick={() => handleRoleChange(role.value)}
                            className={`btn w-100 p-3 border-2 text-center ${
                              selectedRole === role.value
                                ? 'btn-outline-primary border-primary bg-primary bg-opacity-10'
                                : 'btn-outline-secondary border-secondary'
                            }`}
                          >
                            <div className="fs-2 mb-2">{role.icon}</div>
                            <div className="small fw-medium">{role.label}</div>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Name Fields */}
                  <div className="row g-3 mb-3">
                    <div className="col-md-6">
                      <label htmlFor="firstName" className="form-label fw-medium">
                        First Name
                      </label>
                      <div className="position-relative">
                        <div className="position-absolute top-50 start-0 translate-middle-y ps-3">
                          <FaUser className="text-muted" />
                        </div>
                        <input
                          id="firstName"
                          type="text"
                          className={`form-control ps-5 ${errors.firstName ? 'is-invalid' : ''}`}
                          placeholder="First name"
                          {...register('firstName', {
                            required: 'First name is required'
                          })}
                        />
                        {errors.firstName && (
                          <div className="invalid-feedback">
                            {errors.firstName.message}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="lastName" className="form-label fw-medium">
                        Last Name
                      </label>
                      <input
                        id="lastName"
                        type="text"
                        className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                        placeholder="Last name"
                        {...register('lastName', {
                          required: 'Last name is required'
                        })}
                      />
                      {errors.lastName && (
                        <div className="invalid-feedback">
                          {errors.lastName.message}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Username */}
                  <div className="mb-3">
                    <label htmlFor="username" className="form-label fw-medium">
                      Username
                    </label>
                    <input
                      id="username"
                      type="text"
                      className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                      placeholder="Choose a username"
                      {...register('username', {
                        required: 'Username is required',
                        minLength: {
                          value: 3,
                          message: 'Username must be at least 3 characters'
                        }
                      })}
                    />
                    {errors.username && (
                      <div className="invalid-feedback">
                        {errors.username.message}
                      </div>
                    )}
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-medium">
                      Email Address
                    </label>
                    <div className="position-relative">
                      <div className="position-absolute top-50 start-0 translate-middle-y ps-3">
                        <FaEnvelope className="text-muted" />
                      </div>
                      <input
                        id="email"
                        type="email"
                        className={`form-control ps-5 ${errors.email ? 'is-invalid' : ''}`}
                        placeholder="Enter your email"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                          }
                        })}
                      />
                      {errors.email && (
                        <div className="invalid-feedback">
                          {errors.email.message}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* School and Grade (for students) */}
                  {selectedRole === 'student' && (
                    <div className="row g-3 mb-3">
                      <div className="col-md-6">
                        <label htmlFor="school" className="form-label fw-medium">
                          School
                        </label>
                        <div className="position-relative">
                          <div className="position-absolute top-50 start-0 translate-middle-y ps-3">
                            <FaSchool className="text-muted" />
                          </div>
                          <input
                            id="school"
                            type="text"
                            className="form-control ps-5"
                            placeholder="School name"
                            {...register('school')}
                          />
                        </div>
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="grade" className="form-label fw-medium">
                          Grade
                        </label>
                        <div className="position-relative">
                          <div className="position-absolute top-50 start-0 translate-middle-y ps-3">
                            <FaGraduationCap className="text-muted" />
                          </div>
                          <select
                            id="grade"
                            className="form-select ps-5"
                            {...register('grade')}
                          >
                            <option value="">Select Grade</option>
                            <option value="K">Kindergarten</option>
                            <option value="1">1st Grade</option>
                            <option value="2">2nd Grade</option>
                            <option value="3">3rd Grade</option>
                            <option value="4">4th Grade</option>
                            <option value="5">5th Grade</option>
                            <option value="6">6th Grade</option>
                            <option value="7">7th Grade</option>
                            <option value="8">8th Grade</option>
                            <option value="9">9th Grade</option>
                            <option value="10">10th Grade</option>
                            <option value="11">11th Grade</option>
                            <option value="12">12th Grade</option>
                            <option value="college">College</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Subjects (for volunteers) */}
                  {selectedRole === 'volunteer' && (
                    <div className="mb-3">
                      <label htmlFor="subjects" className="form-label fw-medium">
                        Subjects of Expertise
                      </label>
                      <input
                        id="subjects"
                        type="text"
                        className="form-control"
                        placeholder="e.g., Math, Science, English (comma-separated)"
                        {...register('subjects')}
                      />
                      <div className="form-text">
                        List the subjects you can help with, separated by commas
                      </div>
                    </div>
                  )}

                  {/* Phone */}
                  <div className="mb-3">
                    <label htmlFor="phone" className="form-label fw-medium">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      className="form-control"
                      placeholder="Phone number"
                      {...register('phone')}
                    />
                  </div>

                  {/* Password */}
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label fw-medium">
                      Password
                    </label>
                    <div className="position-relative">
                      <div className="position-absolute top-50 start-0 translate-middle-y ps-3">
                        <FaLock className="text-muted" />
                      </div>
                      <input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        className={`form-control ps-5 pe-5 ${errors.password ? 'is-invalid' : ''}`}
                        placeholder="Create a password"
                        {...register('password', {
                          required: 'Password is required',
                          minLength: {
                            value: 6,
                            message: 'Password must be at least 6 characters'
                          }
                        })}
                      />
                      <button
                        type="button"
                        className="btn btn-link position-absolute top-50 end-0 translate-middle-y pe-3 text-muted"
                        onClick={togglePasswordVisibility}
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                      {errors.password && (
                        <div className="invalid-feedback">
                          {errors.password.message}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div className="mb-4">
                    <label htmlFor="confirmPassword" className="form-label fw-medium">
                      Confirm Password
                    </label>
                    <div className="position-relative">
                      <div className="position-absolute top-50 start-0 translate-middle-y ps-3">
                        <FaLock className="text-muted" />
                      </div>
                      <input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        className={`form-control ps-5 pe-5 ${errors.confirmPassword ? 'is-invalid' : ''}`}
                        placeholder="Confirm your password"
                        {...register('confirmPassword', {
                          required: 'Please confirm your password',
                          validate: value => value === password || 'Passwords do not match'
                        })}
                      />
                      <button
                        type="button"
                        className="btn btn-link position-absolute top-50 end-0 translate-middle-y pe-3 text-muted"
                        onClick={toggleConfirmPasswordVisibility}
                      >
                        {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                      </button>
                      {errors.confirmPassword && (
                        <div className="invalid-feedback">
                          {errors.confirmPassword.message}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Root Error */}
                  {errors.root && (
                    <div className="alert alert-danger">
                      {errors.root.message}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="d-grid mb-3">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="btn btn-primary btn-lg"
                    >
                      {isLoading ? (
                        <div className="d-flex align-items-center justify-content-center">
                          <LoadingSpinner size="sm" />
                          <span className="ms-2">Creating account...</span>
                        </div>
                      ) : (
                        'Create Account'
                      )}
                    </button>
                  </div>
                </form>

                {/* Sign In Link */}
                <div className="text-center">
                  <p className="small text-muted mb-0">
                    Already have an account?{' '}
                    <Link
                      to="/login"
                      className="text-decoration-none fw-medium"
                    >
                      Sign in here
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="text-center mt-4">
              <p className="small text-muted">
                By creating an account, you agree to our{' '}
                <a href="#" className="text-decoration-none">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-decoration-none">
                  Privacy Policy
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

