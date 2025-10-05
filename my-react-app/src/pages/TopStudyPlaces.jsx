import React, { useRef } from "react";
import "./TopStudyPlaces.css";
import { FaUniversity, FaCity, FaHospital, FaBuilding, FaLandmark } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Link } from 'react-router-dom'; // 👈 1. Import Link

const towns = [
  
  { name: "Mumbai", icon: <FaCity /> },
  { name: "Delhi", icon: <FaLandmark /> },
  { name: "Bangalore", icon: <FaBuilding /> },
  { name: "Hyderabad", icon: <FaUniversity /> },
  { name: "Chennai", icon: <FaCity /> },
  { name: "Pune", icon: <FaBuilding /> },
  { name: "Ahmedabad", icon: <FaHospital /> },
  { name: "Kolkata", icon: <FaCity /> },
  { name: "Nagpur", icon: <FaUniversity /> },
  { name: "Indore", icon: <FaCity /> },
  { name: "Surat", icon: <FaLandmark /> },
  { name: "Bhopal", icon: <FaHospital /> },
  { name: "Jaipur", icon: <FaCity /> },
  { name: "Lucknow", icon: <FaLandmark /> },
  { name: "Patna", icon: <FaCity /> },
  { name: "Chandigarh", icon: <FaBuilding /> },
  { name: "Coimbatore", icon: <FaUniversity /> },
  { name: "Mysore", icon: <FaCity /> },
  { name: "Kanpur", icon: <FaLandmark /> },
  { name: "Thane", icon: <FaBuilding /> },
];

const TopStudyPlaces = () => {
  const scrollRef = useRef(null);

  const scroll = (scrollOffset) => {
    scrollRef.current.scrollLeft += scrollOffset;
  };

  return (
    <div className="study-places-container">
      <h2>Top Study Places in India</h2>
      <div className="scroll-wrapper">
        <button className="scroll-button left" onClick={() => scroll(-300)}>
          <IoIosArrowBack />
        </button>

        <div className="towns-scroll" ref={scrollRef}>
          {towns.map((town, index) => (
            // 👇 2. Wrap the card in a Link component
            <Link 
              to={`/search?city=${encodeURIComponent(town.name)}`} 
              key={index} 
              className="town-card-link"
            >
              <div className="town-card">
                <div className="icon">{town.icon}</div>
                <p>{town.name}</p>
              </div>
            </Link>
          ))}
        </div>

        <button className="scroll-button right" onClick={() => scroll(300)}>
          <IoIosArrowForward />
        </button>
      </div>
    </div>
  );
};

export default TopStudyPlaces;