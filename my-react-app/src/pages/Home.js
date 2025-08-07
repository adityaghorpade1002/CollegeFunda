import React, { useEffect, useRef, useState } from "react";
// import collegeImage from "../assets/college-image.jpg"; // College image
import principalImage from "../assets/principal.jpg"; // Principal image
import StudyGoals from "./studygoal";
import FeatureCards from "../pages/FeatureCards"; // adjust path
import ad1 from "../assets/ad1.jpg"; // Advertisement 1
import ad2 from "../assets/ad2.jpg"; // Advertisement 2
import ad3 from "../assets/ad3.jpg"; // Advertisement 3
import company1 from "../assets/company-logos/company1.png"; // Company 1 logo
import company2 from "../assets/company-logos/company2.png"; // Company 2 logo
import company3 from "../assets/company-logos/company3.png"; // Company 3 logo
import "./Home.css";

import Footer from "./Footer"; // Import Footer Component
// import RankingCardsV2 from '../pages/RankingCardsV2'; // or './RankingCardsV2' or appropriate path
import RankingsHeaderV2 from '../pages/RankingsHeaderV2'; // or './RankingCardsV2' or appropriate path
import { Link } from "react-router-dom"; // Import Link
import Navbar from '../components/Navbar';  // adjust path if needed
// Inside the return statement, add this where you want the About link:
import TopUniversities from "./TopUniversities";
import RegisterPage from "../components/RegisterPage";
import TopStudyPlaces from "./TopStudyPlaces";
import CollegeSearch  from "./CollegeSearch";

<Link to="/register" className="about-link">About</Link>

const notices = [
  "📢 Admissions for the new semester are now open!",
  "🎓 Convocation Ceremony on March 15, 2025.",
  "📅 Annual Tech Fest starts next month! Register now.",
  "💼 Placement Drive for final-year students on Feb 20.",
  "📖 Library will remain open 24x7 during exams.",
  "🎭 Cultural Fest auditions happening this weekend!",
];

const adImages = [ad1, ad2, ad3]; // Array of advertisements

const Home = () => {
  const principalSectionRef = useRef(null);
  const placementSectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlacementVisible, setIsPlacementVisible] = useState(false);
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  const [placementStats, setPlacementStats] = useState({
    studentsPlaced: 0,
    companiesVisited: 0,
    highestPackage: 0,
  });
  const [enrollmentStats, setEnrollmentStats] = useState({
    mca: 0,
    mba: 0,
    mbaDm: 0,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (principalSectionRef.current) {
      observer.observe(principalSectionRef.current);
    }

    return () => {
      if (principalSectionRef.current) {
        observer.unobserve(principalSectionRef.current);
      }
    };
  }, []);

  // Observe Placement & Enrollment Section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsPlacementVisible(true);

          let count = 0;
          const interval = setInterval(() => {
            setPlacementStats({
              studentsPlaced: Math.min(1000, count * 50),
              companiesVisited: Math.min(150, count * 10),
              highestPackage: Math.min(30, count * 2),
            });

            setEnrollmentStats({
              mca: Math.min(400, count * 40),
              mba: Math.min(350, count * 35),
              mbaDm: Math.min(200, count * 20),
            });

            count++;
            if (count > 20) clearInterval(interval);
          }, 100);
        }
      },
      { threshold: 0.5 }
    );

    if (placementSectionRef.current) {
      observer.observe(placementSectionRef.current);
    }

    return () => {
      if (placementSectionRef.current) {
        observer.unobserve(placementSectionRef.current);
      }
    };
  }, []);

  // Advertisement Slideshow Effect
  useEffect(() => {
    const adInterval = setInterval(() => {
      setCurrentAdIndex((prevIndex) => (prevIndex + 1) % adImages.length);
    }, 5000); // Change ad every 5 seconds

    return () => clearInterval(adInterval);
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="home-page">
        {/* Add any hero content here if needed */}
      </div>
{/* Horizontal Tabs Section */}
<RankingsHeaderV2/>
 <StudyGoals />
      <CollegeSearch />
      <FeatureCards />
      {/* <RankingCardsV2/> */}
      <TopUniversities/>
      <TopStudyPlaces/>

     

      {/* 📢 Advertisement Section */}
      <div className="advertisement-section">
        <h2 className="advertisement-title">🌟 Our Sponsors & Promotions</h2>
        <div className="ad-container">
          <img src={adImages[currentAdIndex]} alt="Advertisement" className="ad-image" />
        </div>
      </div>

   
      {/* Footer Section */}
      <Footer />  {/* Add Footer component here */}
    </div>
  );
};

export default Home;
