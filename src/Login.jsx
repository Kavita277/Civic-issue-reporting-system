import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const IconBuilding = () => (
  <svg fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2L2 7l10 5 10-5-10-5zm0 6l-5.5-2.75L12 2.5l5.5 2.75L12 8zm8 3.5l-2-1v5.75L12 19 6 16.25v-5.75l-2 1v6.5L12 22l8-4v-6.5z"/>
  </svg>
);

const IconEmail = () => (
  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const IconLock = () => (
  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const IconArrowRight = () => (
  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="18" height="18">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

// Fallback City Icon if Google logo is unavailable
const IconCity = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
    <path d="M15 11V5l-3-3-3 3v2H3v14h18V11h-6zm-8 8H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5V9h2v2zm6 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V9h2v2zm0-4h-2V5h2v2zm6 12h-2v-2h2v2zm0-4h-2v-2h2v2z"/>
  </svg>
);

const Login = ({ onViewChange }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    // MOCK LOGIN LOGIC
    // If email contains 'admin', assign admin role. Otherwise user.
    const role = email.toLowerCase().includes('admin') ? 'admin' : 'user';
    const userRoleData = { user_id: 1, role: role };
    
    // Store in localStorage
    localStorage.setItem('role', userRoleData.role);
    localStorage.setItem('user_id', userRoleData.user_id);

    // Role-based Redirection
    if (role === 'admin') {
      navigate('/dashboard');
    } else {
      navigate('/user');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-header">
        <div className="auth-logo-icon">
          <IconBuilding />
        </div>
        <h1 className="auth-title">Civic Integrity</h1>
        <div className="auth-subtitle">Official City Portal Access</div>
      </div>

      <div className="auth-card">
        <h2 className="auth-card-title">Welcome Back</h2>
        <p className="auth-card-desc">Please enter your credentials to access the system.</p>

        <form onSubmit={handleLogin}>
          <div className="auth-form-group">
            <div className="auth-label">Email Address</div>
            <div className="auth-input-wrapper">
              <div className="auth-input-icon">
                <IconEmail />
              </div>
              <input 
                type="email" 
                className="auth-input" 
                placeholder="name@cityhall.gov or user@email.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
          </div>

          <div className="auth-form-group">
            <div className="auth-label">
              <span>Password</span>
              <a href="#" className="auth-label-link" onClick={(e) => e.preventDefault()}>Forgot password?</a>
            </div>
            <div className="auth-input-wrapper">
              <div className="auth-input-icon">
                <IconLock />
              </div>
              <input 
                type="password" 
                className="auth-input" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
          </div>

          <button type="submit" className="auth-btn auth-btn-primary">
            Login <IconArrowRight />
          </button>
        </form>

        <div className="auth-divider"></div>

        <button className="auth-btn auth-btn-secondary" type="button" onClick={() => {
          localStorage.setItem('role', 'admin');
          navigate('/dashboard');
        }}>
          <IconCity /> Sign in as Admin
        </button>
      </div>

      <div className="auth-switch">
        New official member? <span onClick={() => onViewChange('register')}>Register your department</span>
      </div>

      <div className="auth-footer">
        <div>© 2024 CIVIC INTEGRITY SYSTEMS</div>
        <div className="auth-footer-dot"></div>
        <div>SECURE OFFICIAL PORTAL</div>
        <div className="auth-footer-dot"></div>
        <div>DATA PRIVACY PROTOCOL</div>
      </div>
    </div>
  );
};

export default Login;
