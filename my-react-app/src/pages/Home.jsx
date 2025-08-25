import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import StudyGoals from "./studygoal";
import FeatureCards from "./FeatureCards"; // Looks unused, can be removed if not used elsewhere
import "./Home.css";

import Footer from "./Footer";
import RankingsHeaderV2 from "./RankingsHeaderV2";
import TopUniversities from "./TopUniversities";
import TopStudyPlaces from "./TopStudyPlaces";
import CollegeSearch from "./CollegeSearch";
// import CollegesDirectory from "./CollegesDirectory"; // Commented out, remove if not needed

const Home = () => {
  const navigate = useNavigate();

  const [currentAdIndex, setCurrentAdIndex] = useState(0);

  const adImages = []; // No longer imported or used, so removed

  // Auto-slide advertisements logic removed since adImages is not used
  // Or if you want to keep ads, re-add ads imports & adImages array

  // Enrollment stats and intersection observer logic removed as no usage appears here

  return (
    <div className="home-container">
      {/* Hero Section - add if needed */}

      {/* Sections */}
      <RankingsHeaderV2 />
      <StudyGoals />
      <CollegeSearch />
      {/* <CollegesDirectory />  Remove if not required */}
      <TopUniversities />
      <TopStudyPlaces />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
