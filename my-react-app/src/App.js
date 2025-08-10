import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import LoginPage from "./components/LoginPage";
import FacultyLogin from "./pages/FacultyLogin";
import FeatureCards from "./pages/FeatureCards";
import HorizontalTabs from "./pages/studygoal";
import TopColleges from "./pages/TopColleges";
import CollegeRanks from './pages/CollegeRanks';
import TopUniversities from "./pages/TopUniversities";
import RegisterPage from "./components/RegisterPage";
import TopStudyPlaces from "./pages/TopStudyPlaces";
import CollegeInfoPage from "./pages/CollegeInfoPage";
import StatRank from "./pages/StatRank";
import Placement from "./pages/Placement";
import Info from "./pages/Info";
import CourseInfoModule from "./pages/CourseInfoModule";
import Recruiters from "./pages/Recruiters";
import ReviewPage from "./pages/ReviewPage";
import CollegeCard from "./pages/CollegeCard";
import Facilities from "./pages/Facilities";
import CampusGallery from "./pages/CampusGallery";
import Department from "./pages/Department";
import Hostel from "./pages/Hostel";
import Faculty from "./pages/Faculty";
import CollegeSearch from "./pages/CollegeSearch";

import './App.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

// Layout component to wrap all routes and optionally hide Navbar
const Layout = ({ setShowRegister, setShowLogin }) => {
  const location = useLocation();
  const hideNavbar = location.pathname.startsWith("/college/");

  return (
    <>
      {!hideNavbar && <Navbar setShowRegister={setShowRegister} setShowLogin={setShowLogin} />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faculty-login" element={<FacultyLogin />} />
        <Route path="/horizontal" element={<HorizontalTabs />} />
        <Route path="/btech" element={<TopColleges />} />
        <Route path="/college/:id" element={<CollegeInfoPage />} />
        <Route path="/college-ranks" element={<CollegeRanks />} />
        <Route path="/top-universities" element={<TopUniversities />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/login" element={<LoginPage />} />
        {/* Add additional routes as needed */}
      </Routes>
    </>
  );
};

const App = () => {
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    // Check if popups were closed before in this session
    const registerClosed = sessionStorage.getItem("registerClosed");
    const loginClosed = sessionStorage.getItem("loginClosed");

    if (!registerClosed && !loginClosed) {
      const timer = setTimeout(() => {
        setShowRegister(true);
      }, 30000); // 30 seconds

      return () => clearTimeout(timer);
    }
  }, []);

  // Handle closing of Register
  const handleCloseRegister = () => {
    sessionStorage.setItem("registerClosed", "true");
    setShowRegister(false);
  };

  // Handle closing of Login
  const handleCloseLogin = () => {
    sessionStorage.setItem("loginClosed", "true");
    setShowLogin(false);
  };

  return (
    <Router>
      <Layout setShowRegister={setShowRegister} setShowLogin={setShowLogin} />

      {showRegister && (
        <RegisterPage
          onClose={handleCloseRegister}
          setShowLogin={setShowLogin}
        />
      )}

      {showLogin && (
        <LoginPage
          onClose={handleCloseLogin}
          setShowRegister={setShowRegister}
        />
      )}
    </Router>
  );
};

export default App;
