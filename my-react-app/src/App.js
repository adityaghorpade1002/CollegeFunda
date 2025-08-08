import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Navbarcollege from "./pages/Navbarcollege";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import LoginPage from "./components/LoginPage";
import FacultyLogin from "./pages/FacultyLogin";
import FeatureCards from "./pages/FeatureCards";
import "./App.css";
import HorizontalTabs from "./pages/studygoal";
import '@fortawesome/fontawesome-free/css/all.min.css';
import TopColleges from "./pages/TopColleges";
import StudentRegistrationForm from './components/LoginPage';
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
import Facilities  from "./pages/Facilities";
import CampusGallery  from "./pages/CampusGallery";
import Department  from "./pages/Department";
import Hostel  from "./pages/Hostel";
import Faculty  from "./pages/Faculty";
import CollegeSearch  from "./pages/CollegeSearch";

function Layout() {
  const location = useLocation();
  const hideNavbar = location.pathname.startsWith("/college/");

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/college-ranks" element={<CollegeRanks />} />
<Route path="/top-universities" element={<TopUniversities />} />
<Route path="/register" element={<RegisterPage />} />
<Route path="/review" element={<ReviewPage />} />
{/* Add more routes as needed */}

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
   
        <Route path="/faculty-login" element={<FacultyLogin />} />
        <Route path="/horizontal" element={<HorizontalTabs />} />
        <Route path="/btech" element={<TopColleges />} />
        <Route path="/college/:id" element={<CollegeInfoPage />} />
        <Route path="/login" element={<LoginPage />} />

      </Routes>
      
    </>
    
  );
}

export default function App() {
  return (
    
    <Router>
      <Layout />
    </Router>
  );
}
