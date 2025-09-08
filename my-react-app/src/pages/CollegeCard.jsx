// src/pages/CollegeHeader.jsx

import React, { useState, useEffect } from "react";
import { getCollegeById } from "../api/College";
import {
  FaMapMarkerAlt,
  FaUniversity,
  FaCalendarAlt,
  FaBalanceScale,
} from "react-icons/fa";
import collegeBg from "../assets/collegebg.jpeg";   // fallback background
import logo from "../assets/company8.png";         // fallback logo
import "./CollegeCard.css";                        

const CollegeHeader = ({ cid }) => {
  const [college, setCollege] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        console.log("Fetching college id:", cid);
        const data = await getCollegeById(cid);
        setCollege(data);
        console.log("Inside college card : "+data);
      } catch (err) {
        console.error(err);
      }
    };
    loadData();
  }, [cid]);

  if (!college) {
    return <p>Loading college details...</p>;
  }

  return (
    <div
      className="college-header"
      style={{
        backgroundImage: `url(${college.backgroundImage || collegeBg})`,
      }}
    >
      <div className="overlay">
        <div className="college-content">
          <div className="college-left">
            <img
              src={college.college_logo || logo}
              alt={`${college.name} logo`}
              className="college-logo"
            />
            <div className="college-info">
              <h1 className="college-title">{college.college_name}</h1>
              <span>
                <FaMapMarkerAlt /> {college.city}, {college.state}
              </span>
              <div className="college-meta">
                <span>
                  <FaUniversity /> {college.affiliation}
                </span>{" "}
                
                <span>
                  <FaCalendarAlt /> Estd {college.established_year}
                </span>
              </div>
              <div className="college-ranking">
                <span className="ranking-badge">{college.ranking}</span>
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
              <span className="rating-score">{college.rating}</span>
              <span className="stars">★★★★☆</span>
              <a href="#">({college.reviews} Reviews)</a>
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
