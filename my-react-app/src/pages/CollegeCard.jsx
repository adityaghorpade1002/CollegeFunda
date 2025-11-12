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
import { FaStar, FaStarHalfAlt, FaRegStar ,FaDownload, FaPaperPlane  } from 'react-icons/fa';

// --- (NEW) Import your new modal component ---
import ClaimCollegeModal from "./ClaimCollegeModal"; // (You will need to create this file)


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

  // --- (ADDED) State to manage the modal visibility ---
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);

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
        console.log("Inside college card : " + data);
      } catch (err) {
        console.error(err);
      }
    };
    loadData();
  }, [cid]);


  // --- (NEW) Handlers for the modal ---
  const handleOpenClaimModal = (e) => {
    e.preventDefault(); // Prevent the link from navigating
    setIsClaimModalOpen(true);
  };

  const handleCloseClaimModal = () => {
    setIsClaimModalOpen(false);
  };

  const handleClaimSubmit = (formData) => {
    // This function would be passed to your modal
    // Here, you would send the formData to your backend
    console.log("Claim request submitted:", formData);
    // You'd probably show a "Success! Admin will review." message
    handleCloseClaimModal();
  };

  if (!college) {
    return <p>Loading college details...</p>;
  }

  const backgroundImageUrl = college.college_detail?.bg_image || collegeBg;
  const brochureUrl = college.college_detail?.brochure;
  const collegeApplicationUrl = college.college_url;

 return (
    // --- (ADDED) React Fragment to wrap modal and content ---
    <>
      <div
        className="college-header"
        style={{
          backgroundImage: `url(${backgroundImageUrl || collegeBg})`,
        }}
      >
        <div className="overlay">
          <div className="college-content">
            <div className="college-left">
              <img
                src={college.college_logo || logo}
                alt={`${college.college_name} logo`} // Fixed alt text to be consistent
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
                  {/* <span className="ranking-badge">{college.ranking}</span> */}
                  <a href="#" className="compare">
                    <FaBalanceScale /> Compare
                  </a>
                </div>
              </div>
            </div>
            <div className="college-right">
              <div className="rating" style={{ display: "flex" }}>
                {averageRating ? (
                  <>
                    <span className="rating-score">{averageRating.toFixed(1)}</span>
                    <span className="stars"><StarRating rating={averageRating} /></span>
                  </>
                ) : (
                  <span className="rating-score">No Ratings Yet</span>
                )}
              </div>

              {brochureUrl && (
                <a href={brochureUrl} download target="_blank" rel="noopener noreferrer" className="cta-btn brochure">
                  <FaDownload /> Download Brochure
                </a>
              )}

              {collegeApplicationUrl && (
                <a href={collegeApplicationUrl} target="_blank" rel="noopener noreferrer" className="cta-btn apply">
                  <FaPaperPlane /> Apply Now
                </a>
              )}

              {/* --- (MODIFIED) This link now opens the modal --- */}
              <a 
                href="#" 
                className="claim-link" 
                onClick={handleOpenClaimModal}
              >
                Claim this college
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* --- (ADDED) Conditionally render the modal --- */}
      {isClaimModalOpen && (
        <ClaimCollegeModal
          collegeName={college.college_name}
          collegeId={college.cid}
          onClose={handleCloseClaimModal}
          onSubmit={handleClaimSubmit}
        />
      )}
    </>
  );
};

export default CollegeHeader;