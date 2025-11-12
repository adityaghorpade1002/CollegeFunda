// App.js
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import AdminPage from "./admin/AdminPage";
import Navbar from "./pages/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Admissions from "./pages/Admissions";
import Events from "./pages/Events";
import Contact from "./pages/Contact";
import FAQPage from "./pages/FAQPage";
import LoginPage from "./pages/LoginPage";
import FacultyLogin from "./pages/FacultyLogin";
import HorizontalTabs from "./pages/studygoal";
import TopColleges from "./pages/TopColleges";
import CollegeRanks from './pages/CollegeRanks';
import TopUniversities from "./pages/TopUniversities";
import RegisterPage from "./pages/RegisterPage";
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
import CollegesDirectory from "./pages/CollegesDirectory";
import SearchResultsPage from "./pages/SearchResultsPage"; 
import './App.css';
// import '@fortawesome/fontawesome-free/css/all.min.css'; // Commented out to prevent global CSS conflicts
import CollegePage from "./college/CollegePage";
import CollegeLogin from "./college/pages/CollegeLogin";
import { CollegeAuthProvider } from "./college/context/CollegeAuthContext";



const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const { isAuthenticated } = useAuth();
  // ⏳ Auto open login after 10 sec
   // In your App.js file

useEffect(() => {
 
  if (!isAuthenticated && !sessionStorage.getItem('popupShown')) {
    const timer = setTimeout(() => {
      setShowLogin(true);
      sessionStorage.setItem('popupShown', 'true');
    }, 10000); 
    return () => clearTimeout(timer);
  }
}, [isAuthenticated]);

    const AppRoutes = () => {
      const location = useLocation();
    const isAdminRoute = location.pathname.startsWith('/admin');
    const isCollegeRoute = location.pathname.startsWith('/college/collegeAdmin');

    return (
      <>
        {!isAdminRoute && !isCollegeRoute && (
          <Navbar onLoginClick={() => setShowLogin(true)} />
        )}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element= {<FAQPage />} />
          <Route path="/faculty-login" element={<FacultyLogin />} />
          <Route path="/horizontal" element={<HorizontalTabs />} />
          <Route path="/btech" element={<TopColleges />} />
          <Route path="/college/:cid" element={<CollegeInfoPage />} />
          <Route path="/college-ranks" element={<CollegeRanks />} />
          <Route path="/top-universities" element={<TopUniversities />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/admin/*" element={<AdminPage />} />
          <Route path="/college/login" element={<CollegeLogin />} />
          <Route path="/college/*" element={<CollegePage />} />
        </Routes>

        {showLogin && (
          <LoginPage
            onClose={() => setShowLogin(false)}
            onOpenRegister={() => {
              setShowLogin(false);
              setShowRegister(true);
            }}
          />
        )}

        {showRegister && (
          <RegisterPage
            onClose={() => setShowRegister(false)}
            onOpenLogin={() => {
              setShowRegister(false);
              setShowLogin(true);
            }}
          />
        )}
      </>
    );
  };

  return(
    <Router>
      <CollegeAuthProvider>
        <AppRoutes />
      </CollegeAuthProvider>
    </Router>
  );
};


export default App;