import React, { createContext, useState, useContext, useEffect } from 'react';

// 1. Create the context
const AuthContext = createContext(null);



// 2. Create the provider component
export const AuthProvider = ({ children }) => {
  const [authToken, setAuthToken] = useState(null);
  const [student, setStudent] = useState(null);

  // On initial load, check localStorage for existing session
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const studentData = localStorage.getItem('studentData');
    if (token && studentData) {
      setAuthToken(token);
      setStudent(JSON.parse(studentData));
    }
  }, []);

  const login = (token, studentData) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('studentData', JSON.stringify(studentData));
    setAuthToken(token);
    setStudent(studentData);
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('studentData');
    setAuthToken(null);
    setStudent(null);
    // Optional: redirect to home or refresh
    window.location.href = '/'; 
  };

  const isAuthenticated = !!authToken;

  // The values to be shared with all components
  const value = { isAuthenticated, student, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 3. Create a custom hook for easy access to the context
export const useAuth = () => {
  return useContext(AuthContext);
};