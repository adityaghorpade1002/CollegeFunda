// src/context/CollegeAuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';

const CollegeAuthContext = createContext(null);

export const CollegeAuthProvider = ({ children }) => {
  const [authToken, setAuthToken] = useState(null);
  const [college, setCollege] = useState(null);
  // 1. ADD THIS LOADING STATE
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const token = localStorage.getItem('collegeAuthToken');
      const collegeData = localStorage.getItem('collegeData');
      
      if (token && collegeData) {
        setAuthToken(token);
        setCollege(JSON.parse(collegeData));
      }
    } catch (error) {
        console.error("Failed to load auth from storage", error);
        // Clear bad data
        localStorage.removeItem('collegeAuthToken');
        localStorage.removeItem('collegeData');
    } finally {
        // 2. ALWAYS SET LOADING TO FALSE AFTER CHECKING
        setIsLoading(false);
    }
  }, []); // Empty array means this runs only once on app load

  const login = (token, collegeData) => {
    localStorage.setItem('collegeAuthToken', token);
    localStorage.setItem('collegeData', JSON.stringify(collegeData));
    setAuthToken(token);
    setCollege(collegeData);
  };

  const logout = () => {
    localStorage.removeItem('collegeAuthToken');
    localStorage.removeItem('collegeData');
    setAuthToken(null);
    setCollege(null);
    window.location.href = '/';
  };

  const isAuthenticated = !!authToken;

  // 3. EXPOSE isLoading IN THE VALUE
  const value = { isAuthenticated, college, login, logout, isLoading };

  return <CollegeAuthContext.Provider value={value}>{children}</CollegeAuthContext.Provider>;
};

export const useCollegeAuth = () => useContext(CollegeAuthContext);