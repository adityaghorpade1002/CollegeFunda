import React, { useRef } from "react";
import { useNavigate } from 'react-router-dom';

import "./TopUniversities.css";

const universities = [
  {
    name: "IIT Bombay - Indian Institute of Technology - [IITB]",
    location: "Mumbai, Maharashtra | AICTE, UGC",
    course: "ME/M.Tech",
    fees: "72.00 K",
    rating: "4.4/5",
    reviews: "401 reviews",
    rank: "Ranked 129 out of 1401 QS",
    badge: "10/10",
    feeNote: "First Year Fees",
    image: "/images/background.jpeg",
  },
  {
    name: "All India Institute of Medical Sciences - [AIIMS]",
    location: "New Delhi, Delhi NCR | MCI, UGC",
    course: "M.Phil/Ph.D in Science",
    fees: "1.80 K",
    rating: "4.3/5",
    reviews: "254 reviews",
    rank: "Ranked 889 out of 2000 CWUR",
    badge: "10/10",
    feeNote: "First Year Fees",
     image: "/images/background.jpeg",
  },
  {
    name: "Chandigarh University - [CU]",
    location: "Chandigarh, Chandigarh | NCTE, AICTE",
    course: "MBA/PGDM",
    fees: "3.19 Lacs",
    rating: "4.4/5",
    reviews: "3758 reviews",
    rank: "Ranked 27 out of 103 IIRF, Ranked 691 out of 1401",
    badge: "7.1/10",
    feeNote: "First Year Fees",
    image: "/images/background.jpeg",
  },
  {
    name: "Christian Medical College - [CMC]",
    location: "Vellore, Tamil Nadu | INC, MCI",
    course: "BMLT",
    fees: "35.97 K",
    rating: "4.4/5",
    reviews: "42 reviews",
    rank: "Top 10 in India",
    badge: "10/10",
    feeNote: "First Year Fees",
     image: "/images/background.jpeg",
  },
  {
    name: "IIT Kanpur - Indian Institute of Technology - [IITK]",
    location: "Kanpur, Uttar Pradesh | UGC",
    course: "MBA/PGDM",
    fees: "3.92 Lacs",
    rating: "4.4/5",
    reviews: "466 reviews",
    rank: "Top 5 in India",
    badge: "10/10",
    feeNote: "First Year Fees",
    image: "/images/background.jpeg",
  },
   {
    name: "Dummy University 1",
    location: "Dummy City, State | UGC",
    course: "B.Tech",
    fees: "90.00 K",
    rating: "4.2/5",
    reviews: "100 reviews",
    rank: "Top 150",
    badge: "9.0/10",
    feeNote: "First Year Fees",
    image: "/images/background.jpeg",
  },
  {
    name: "Dummy University 2",
    location: "Demo Town, State | AICTE",
    course: "MBA",
    fees: "2.10 Lacs",
    rating: "4.1/5",
    reviews: "89 reviews",
    rank: "Top 200",
    badge: "8.5/10",
    feeNote: "First Year Fees",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Dummy University 3",
    location: "Sample City, State | MCI",
    course: "MBBS",
    fees: "3.50 Lacs",
    rating: "4.0/5",
    reviews: "210 reviews",
    rank: "Top 100",
    badge: "8.0/10",
    feeNote: "First Year Fees",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Dummy University 4",
    location: "Placeholder, State | AICTE, UGC",
    course: "M.Tech",
    fees: "1.20 Lacs",
    rating: "3.9/5",
    reviews: "70 reviews",
    rank: "Top 300",
    badge: "7.5/10",
    feeNote: "First Year Fees",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Dummy University 5",
    location: "Virtual City, State | AIU",
    course: "Ph.D",
    fees: "65.00 K",
    rating: "4.2/5",
    reviews: "33 reviews",
    rank: "Top 400",
    badge: "9.2/10",
    feeNote: "First Year Fees",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Dummy University 6",
    location: "Nowhere, Utopia | UGC",
    course: "BBA",
    fees: "1.10 Lacs",
    rating: "4.1/5",
    reviews: "54 reviews",
    rank: "Top 250",
    badge: "8.0/10",
    feeNote: "First Year Fees",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Dummy University 7",
    location: "Alpha City, Beta State | AICTE",
    course: "BCA",
    fees: "85.00 K",
    rating: "3.8/5",
    reviews: "67 reviews",
    rank: "Top 350",
    badge: "7.8/10",
    feeNote: "First Year Fees",
    image: "https://via.placeholder.com/150",
  },

];

const TopUniversities = () => {
  const row1Ref = useRef(null);
  const navigate = useNavigate(); // ✅ Hook

  const scrollRow = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = direction === "left" ? -320 : 320;
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const goToCollegePage = (index) => {
    navigate(`/college/${index}`);
  };

  return (
    <div className="top-universities">
      <h2>Top Universities/Colleges</h2>

      <div className="row-wrapper">
        <button className="scroll-btn left" onClick={() => scrollRow(row1Ref, "left")}>
          &#10094;
        </button>

        <div className="university-cards" ref={row1Ref}>
          {universities.map((u, index) => (
            <div
              key={index}
              className="card"
              onClick={() => goToCollegePage(index)} // ✅ Add click handler
              style={{ cursor: "pointer" }}
            >
              <div
                className="card-header"
                style={{
                  backgroundImage: `url(${u.image})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="overlay" />
                <div className="badge">{u.badge}</div>
                <h3 className="uni-name">{u.name}</h3>
                <p className="location">{u.location}</p>
              </div>
              <div className="card-body">
                <div className="course">{u.course}</div>
                <div className="fee">
                  <span className="highlight">{u.fees}</span> {u.feeNote}
                </div>
                <div className="rating">
                  ⭐ {u.rating}
                  <span className="reviews"> • {u.reviews}</span>
                </div>
                <div className="rank">{u.rank}</div>
              </div>
              <div className="card-footer">
                <p>View All Courses and fees</p>
                <p>Download Brochure</p>
                <p>Compare</p>
              </div>
            </div>
          ))}
        </div>

        <button className="scroll-btn right" onClick={() => scrollRow(row1Ref, "right")}>
          &#10095;
        </button>
      </div>
    </div>
  );
};


export default TopUniversities;
export { universities };
