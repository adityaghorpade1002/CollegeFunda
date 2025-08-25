import React from "react";
import "./CollegeInfoHeader.css";

export default function CollegeInfoHeader({ collegeName, location, rating, totalRatings }) {
  const getStars = () => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating - fullStars >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star full-star"></i>);
    }
    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt half-star"></i>);
    }
    while (stars.length < 5) {
      stars.push(<i key={"empty" + stars.length} className="far fa-star empty-star"></i>);
    }
    return stars;
  };

  return (
    <div className="college-header-container">
      <div className="college-header">
        <div className="college-content">
          <div className="college-icon-title">
            <i className="fas fa-university"></i>
            <span>{collegeName}</span>
          </div>
          <h2 className="college-location">{location}</h2>
          <p className="college-description">
            One of India's premier institutions, known for academic excellence and global collaborations.
          </p>

          <div className="rating-section">
            <div className="stars">{getStars()}</div>
            <div className="rating-number">{rating.toFixed(1)} / 5</div>
            <div className="total-ratings">({totalRatings.toLocaleString()} ratings)</div>
          </div>
        </div>
      </div>
    </div>
  );
}
