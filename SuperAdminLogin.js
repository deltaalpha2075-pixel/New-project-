import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SuperAdmin.css';

function SuperAdminLogin() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      if (credentials.username === 'superadmin' && credentials.password === 'superadmin123') {
        localStorage.setItem('superAdminAuth', 'true');
        navigate('/superadmin/dashboard');
      } else {
        setError('Invalid username or password');
        setLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="superadmin-login-container">
      {/* Background Pattern */}
      <div className="login-bg-pattern"></div>
              
      {/* Animated Shapes */}
      <div className="animated-shape shape-1"></div>
      <div className="animated-shape shape-2"></div>
      <div className="animated-shape shape-3"></div>
      
      <div className="login-wrapper">
        {/* Left Side - Branding */}
        <div className="login-brand">
          <div className="brand-content">
            {/* Logo with Frame */}
            <div className="hospital-logo-frame">
              <img 
                src="/my-react-app/public/images/hospital-logo.jpg" 
                alt="Nepalgunj Neuro Hospital" 
                className="hospital-logo-image"
              />
              <div className="logo-glow"></div>
            </div>
            
            <h1 className="brand-title">Nepalgunj Neuro Hospital</h1>
            <p className="brand-subtitle">Advanced Neuroscience & Multispecialty Care</p>
            
            <div className="brand-features">
              <div className="feature-item">
                <span className="feature-icon">🛡️</span>
                <span>Secure Access</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">📊</span>
                <span>Real-time Analytics</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🔒</span>
                <span>Encrypted Data</span>
              </div>
            </div>
            
            <div className="brand-footer">
              <p>Super Admin Portal</p>
              <p className="version">v2.0.0</p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-form-container">
          <div className="form-header">
            <h2>Welcome Back</h2>
            <p>Please sign in to continue</p>
          </div>

          {error && (
            <div className="error-alert">
              <span className="alert-icon">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label htmlFor="username">
                <span className="label-icon">👤</span>
                Username
              </label>
              <div className="input-wrapper">
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={credentials.username}
                  onChange={handleChange}
                  required
                  placeholder="Enter your username"
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="password">
                <span className="label-icon">🔐</span>
                Password
              </label>
              <div className="input-wrapper">
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <div className="form-options">
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkbox-text">Remember me</span>
              </label>
              <a href="./SuperAdminLogin.js" className="forgot-link">Forgot Password?</a>
            </div>

            <button 
              type="submit" 
              className={`login-btn ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  Verifying...
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <span className="btn-icon">→</span>
                </>
              )}
            </button>
          </form>

          <div className="login-footer">
            <p> Nepalgunj Neuro Hospital </p>
            <div className="security-badges">
              <span className="badge">🔒 256-bit</span>
              <span className="badge">✓ PCI Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SuperAdminLogin;