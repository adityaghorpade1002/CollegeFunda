// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useCollegeAuth } from '../context/CollegeAuthContext';

const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useCollegeAuth();

  // 1. Wait until the auth state is resolved
  if (isLoading) {
    // You can replace this with a proper spinner component
    return <p>Loading session...</p>;
  }

  // 2. If not authenticated, redirect to the login page
  if (!isAuthenticated) {
    // 'replace' prevents the user from hitting "back" and
    // ending up on the login page after logging in.
    return <Navigate to="/college/login" replace />;
  }

  // 3. If authenticated, render the child component (e.g., LeadsAvailed)
  // The <Outlet /> component is a placeholder for your page.
  return <Outlet />;
};

export default ProtectedRoute;