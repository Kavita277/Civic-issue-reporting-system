// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import './App.css';
import Login from './Login';
import Register from './Register';
import Dashboard from './pages/Dashboard';

// Helper components so we can use the `useNavigate` hook inside the Router
function LoginScreen() {
  const navigate = useNavigate();
  return (
    <Login onViewChange={(view) => {
      if (view === 'dashboard') navigate('/dashboard');
      if (view === 'register') navigate('/register');
    }} />
  );
}

function RegisterScreen() {
  const navigate = useNavigate();
  return (
    <Register onViewChange={(view) => {
      if (view === 'dashboard') navigate('/dashboard');
      if (view === 'login') navigate('/');
    }} />
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route to Login */}
        <Route path="/" element={<LoginScreen />} />

        {/* Register route */}
        <Route path="/register" element={<RegisterScreen />} />

        {/* Our newly functional Dashboard route */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Fallback to root for any other URLs */}
        <Route path="/reports" element={<Navigate to="/dashboard" />} />
        <Route path="/analytics" element={<Navigate to="/dashboard" />} />
        <Route path="/settings" element={<Navigate to="/dashboard" />} />
      </Routes>
    </Router>
  );
}

export default App;
