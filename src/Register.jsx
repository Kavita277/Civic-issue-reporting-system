import React from 'react';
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

const IconUser = () => (
  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const IconOffice = () => (
  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);

const IconArrowRight = () => (
  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" width="18" height="18">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

const Register = ({ onViewChange }) => {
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
        <h2 className="auth-card-title">Register Department</h2>
        <p className="auth-card-desc">Create a new official account to manage your district's infrastructure.</p>

        <form onSubmit={(e) => { e.preventDefault(); onViewChange('dashboard'); }}>
          <div className="auth-form-group">
            <div className="auth-label">Full Name</div>
            <div className="auth-input-wrapper">
              <div className="auth-input-icon">
                <IconUser />
              </div>
              <input type="text" className="auth-input" placeholder="Official contact name" required />
            </div>
          </div>

          <div className="auth-form-group">
            <div className="auth-label">Department / District</div>
            <div className="auth-input-wrapper">
              <div className="auth-input-icon">
                <IconOffice />
              </div>
              <input type="text" className="auth-input" placeholder="e.g. Public Works Dist. 4" required />
            </div>
          </div>

          <div className="auth-form-group">
            <div className="auth-label">Official Email Address</div>
            <div className="auth-input-wrapper">
              <div className="auth-input-icon">
                <IconEmail />
              </div>
              <input type="email" className="auth-input" placeholder="name@cityhall.gov" required />
            </div>
          </div>

          <div className="auth-form-group">
            <div className="auth-label">Password</div>
            <div className="auth-input-wrapper">
              <div className="auth-input-icon">
                <IconLock />
              </div>
              <input type="password" className="auth-input" placeholder="••••••••" required />
            </div>
          </div>

          <button type="submit" className="auth-btn auth-btn-primary">
            Create Account <IconArrowRight />
          </button>
        </form>
      </div>

      <div className="auth-switch">
        Already have an account? <span onClick={() => onViewChange('login')}>Sign in here</span>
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

export default Register;
