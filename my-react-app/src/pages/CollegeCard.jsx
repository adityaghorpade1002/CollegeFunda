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
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';    


const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(<FaStar key={i} />);
    } else if (rating >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} />);
    } else {
      stars.push(<FaRegStar key={i} />);
    }
  }
  // You can apply color and size directly via props or CSS
  return <span className="star-rating" style={{ color: '#f59e0b' }}>{stars}</span>;
};

const CollegeHeader = ({ cid }) => {
  const [college, setCollege] = useState(null);
  const [averageRating, setAverageRating] = useState(null);

  useEffect(() => {
    // Retrieve the stored rating from localStorage
    const storedRating = localStorage.getItem(`college_${cid}_avgRating`);
    if (storedRating) {
      // Convert the string value back to a number
      setAverageRating(parseFloat(storedRating));
    }
  }, [cid]);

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
            <div className="rating" style={{display:"flex"}}>
              <span className="rating-score">{averageRating.toFixed(1)}</span>
              <span className="stars"> <StarRating rating={averageRating} /></span><br/>
              
            </div>
            <button className="cta-btn">Download Brochure</button>
            <button className="cta-btn">Apply Now</button>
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
