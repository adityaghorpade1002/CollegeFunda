// src/pages/FacultyLogin.js
import React from "react";
import LoginForm from "../components/LoginPage";

const FacultyLogin = () => {
  return (
    <div className="page">
      <LoginForm userType="Faculty" />
    </div>
  );
};

export default FacultyLogin;