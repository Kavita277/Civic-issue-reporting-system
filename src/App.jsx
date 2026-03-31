import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './Login';
import Register from './Register';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import Reports from './pages/admin/Reports';
import Analytics from './pages/admin/Analytics';

// User Pages
import UserDashboard from './pages/user/UserDashboard';

// Helper component for Role-Based Protection & Redirects
function ProtectedRoute({ element, allowedRole }) {
  const role = localStorage.getItem('role');
  
  if (!role) {
    return <Navigate to="/" replace />;
  }
  
  if (allowedRole && role !== allowedRole) {
    // Redirect to correct dashboard based on role
    return <Navigate to={role === 'admin' ? '/dashboard' : '/user'} replace />;
  }
  
  return element;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register onViewChange={() => {}} />} />

        {/* Admin Routes */}
        <Route path="/dashboard" element={<ProtectedRoute element={<Dashboard />} allowedRole="admin" />} />
        <Route path="/reports" element={<ProtectedRoute element={<Reports />} allowedRole="admin" />} />
        <Route path="/analytics" element={<ProtectedRoute element={<Analytics />} allowedRole="admin" />} />
        <Route path="/settings" element={<ProtectedRoute element={<Dashboard />} allowedRole="admin" />} />

        {/* User Route */}
        <Route path="/user" element={<ProtectedRoute element={<UserDashboard />} allowedRole="user" />} />
        
        {/* Fallback to root for any other URLs */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
