// src/pages/CollegeCard.jsx or CollegeHeader.jsx

import React from "react";
import {
  FaMapMarkerAlt,
  FaUniversity,
  FaCalendarAlt,
  FaBalanceScale,
} from "react-icons/fa";
import collegeBg from "../assets/collegebg.jpeg";   // ✅ import background image
import logo from "../assets/company8.png";         // ✅ import logo
import "./CollegeCard.css";                        // ✅ your CSS file

const CollegeHeader = ({ college }) => {
  const data = college || {
    name: "IIT Madras: Admission 2025, Courses, Fees, Ranking, Cutoff, Placement",
    city: "Chennai",
    state: "Tamil Nadu",
    affiliation: "Autonomous University",
    establishedYear: 1959,
    backgroundImage: collegeBg, // ✅ use imported image
    logo: logo,                 // ✅ use imported logo
    ranking: "#1 For Overall By Outlook",
    rating: 4.3,
    reviews: 416,
  };

  return (
    <div
      className="college-header"
      style={{
        backgroundImage: `url(${data.backgroundImage})`,
      }}
    >
      <div className="overlay">
        <div className="college-content">
          <div className="college-left">
            <img
              src={data.logo}
              alt={`${data.name} logo`}
              className="college-logo"
            />
            <div className="college-info">
              <h1 className="college-title">{data.name}</h1>
              <span>
                <FaMapMarkerAlt /> {data.city}, {data.state}
              </span>
              <div className="college-meta">
                <span>
                  <FaUniversity /> {data.affiliation}
                </span>{" "}
                |
                <span>
                  <FaCalendarAlt /> Estd {data.establishedYear}
                </span>
              </div>
              <div className="college-ranking">
                <span className="ranking-badge">{data.ranking}</span>
                <a href="#" className="course-finder">
                  Course Finder
                </a>{" "}
                |
                <a href="#" className="compare">
                  <FaBalanceScale /> Compare
                </a>
              </div>
            </div>
          </div>
          <div className="college-right">
            <div className="rating">
              <span className="rating-score">{data.rating}</span>
              <span className="stars">★★★★☆</span>
              <a href="#">({data.reviews} Reviews)</a>
            </div>
            <button className="cta-btn">Will You Get In</button>
            <button className="cta-btn">Get Contact Details</button>
            <a href="#" className="claim-link">
              Claim this college
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeHeader;
