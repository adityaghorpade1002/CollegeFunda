import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import StudyGoals from "./studygoal";
import FeatureCards from "../pages/FeatureCards";
import ad1 from "../assets/ad1.jpg";
import ad2 from "../assets/ad2.jpg";
import ad3 from "../assets/ad3.jpg";
import "./Home.css";

import Footer from "./Footer";
import RankingsHeaderV2 from '../pages/RankingsHeaderV2';
import TopUniversities from "./TopUniversities";
import TopStudyPlaces from "./TopStudyPlaces";
import CollegeSearch from "./CollegeSearch";

const adImages = [ad1, ad2, ad3];

const Home = () => {
  const navigate = useNavigate();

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

  // ⏳ Timer to redirect after 30 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/register');
    }, 30000); // 30 seconds

    return () => clearTimeout(timer); // Cleanup on unmount
  }, [navigate]);

  // 👁️ Intersection observer for principal section animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );

    if (principalSectionRef.current) observer.observe(principalSectionRef.current);

    return () => {
      if (principalSectionRef.current) observer.unobserve(principalSectionRef.current);
    };
  }, []);

  // 📈 Intersection observer for placement section stats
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

    if (placementSectionRef.current) observer.observe(placementSectionRef.current);

    return () => {
      if (placementSectionRef.current) observer.unobserve(placementSectionRef.current);
    };
  }, []);

  // 📸 Auto-slide advertisements
  useEffect(() => {
    const adInterval = setInterval(() => {
      setCurrentAdIndex((prevIndex) => (prevIndex + 1) % adImages.length);
    }, 5000);

    return () => clearInterval(adInterval);
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
     
      {/* Sections */}
      <RankingsHeaderV2 />
      <StudyGoals />
      <CollegeSearch />
      <FeatureCards />
      <TopUniversities />
      <TopStudyPlaces />

      {/* 📢 Advertisement Section */}
      <div className="advertisement-section">
        <h2 className="advertisement-title">🌟 Our Sponsors & Promotions</h2>
        <div className="ad-container">
          <img
            src={adImages[currentAdIndex]}
            alt="Advertisement"
            className="ad-image"
          />
        </div>
      </div>

      {/* 📊 Placement Stats (if used visually elsewhere) */}
      <div ref={placementSectionRef} className="placement-stats">
        {isPlacementVisible && (
          <div>
            <p>Students Placed: {placementStats.studentsPlaced}</p>
            <p>Companies Visited: {placementStats.companiesVisited}</p>
            <p>Highest Package: ₹{placementStats.highestPackage} LPA</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
