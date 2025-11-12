import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authToken, setAuthToken] = useState(null);
  const [student, setStudent] = useState(null);

  // ✅ Add this for modal control
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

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
    window.location.href = '/';
  };

  const isAuthenticated = !!authToken;

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        student,
        login,
        logout,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
