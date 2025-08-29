import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { FaEye, FaEyeSlash, FaEnvelope, FaLock } from 'react-icons/fa';
import LoadingSpinner from '../components/common/LoadingSpinner';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const result = await login(data.email, data.password);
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

  return (
    <div className="min-vh-100 bg-light d-flex align-items-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-4">
            <div className="text-center mb-4">
              <div className="bg-primary rounded-3 d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '64px', height: '64px' }}>
                <span className="text-white fw-bold fs-2">S</span>
              </div>
              <h2 className="h3 fw-bold text-dark mb-2">
                Welcome Back
              </h2>
              <p className="text-muted">
                Sign in to your SchoolHelp account
              </p>
            </div>

            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {/* Email Field */}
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
                        autoComplete="email"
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

                  {/* Password Field */}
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
                        autoComplete="current-password"
                        className={`form-control ps-5 pe-5 ${errors.password ? 'is-invalid' : ''}`}
                        placeholder="Enter your password"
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

                  {/* Remember Me & Forgot Password */}
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="form-check">
                      <input
                        id="remember-me"
                        name="remember-me"
                        type="checkbox"
                        className="form-check-input"
                      />
                      <label htmlFor="remember-me" className="form-check-label small">
                        Remember me
                      </label>
                    </div>

                    <div className="small">
                      <a href="#" className="text-decoration-none">
                        Forgot your password?
                      </a>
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
                          <span className="ms-2">Signing in...</span>
                        </div>
                      ) : (
                        'Sign In'
                      )}
                    </button>
                  </div>
                </form>

                {/* Divider */}
                <div className="text-center mb-3">
                  <span className="bg-white px-3 text-muted small">Or continue with</span>
                  <hr className="mt-n3" />
                </div>

                {/* Sign Up Link */}
                <div className="text-center">
                  <p className="small text-muted mb-0">
                    Don't have an account?{' '}
                    <Link
                      to="/register"
                      className="text-decoration-none fw-medium"
                    >
                      Sign up here
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="text-center mt-4">
              <p className="small text-muted">
                By signing in, you agree to our{' '}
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

export default LoginPage;

