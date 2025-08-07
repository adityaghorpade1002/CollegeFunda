import React from "react";
import "./Recruiters.css";

const Recruiters = () => {
  return (
    <div className="recruiters-section">
      <h2 className="recruiters-title">
        🚀 Our Esteemed Visiting Companies & Recruiters
      </h2>

      <div className="recruiters-gallery">
        <div className="recruiter-item">
          <img src="/images/company1.jpeg" alt="Company 1" className="recruiter-logo" />
        </div>
        <div className="recruiter-item">
          <img src="/images/company2.jpeg" alt="Company 2" className="recruiter-logo" />
        </div>
        <div className="recruiter-item">
          <img src="/images/company3.jpeg" alt="Company 3" className="recruiter-logo" />
        </div>
        {/* Add more recruiter-item blocks as needed */}
      </div>

      {/* New Reviews Heading */}
      <h3 className="reviews-title">
        ⭐ What Our Recruiters Say
      </h3>
    </div>
  );
};

export default Recruiters;
