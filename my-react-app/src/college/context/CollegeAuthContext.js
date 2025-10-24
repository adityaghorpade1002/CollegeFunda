import React, { createContext, useState, useContext, useEffect } from 'react';

const CollegeAuthContext = createContext(null);

export const CollegeAuthProvider = ({ children }) => {
  const [authToken, setAuthToken] = useState(null);
  const [college, setCollege] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('collegeAuthToken');
    const collegeData = localStorage.getItem('collegeData');
    if (token && collegeData) {
      setAuthToken(token);
      setCollege(JSON.parse(collegeData));
    }
  }, []);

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

  const value = { isAuthenticated, college, login, logout };
  return <CollegeAuthContext.Provider value={value}>{children}</CollegeAuthContext.Provider>;
};

export const useCollegeAuth = () => useContext(CollegeAuthContext);


