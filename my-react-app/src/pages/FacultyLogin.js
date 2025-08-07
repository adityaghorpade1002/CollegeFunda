// src/pages/FacultyLogin.js
import React from "react";
import LoginForm from "../components/LoginForm";

const FacultyLogin = () => {
  return (
    <div className="page">
      <LoginForm userType="Faculty" />
    </div>
  );
};

export default FacultyLogin;