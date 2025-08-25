import React from "react";
import "./ReviewPage.css";

const ratings = {
  average: 4.7,
  total: 565,
  categories: [
    { name: "Reliability", score: 4.1, color: "#FFA500" },
    { name: "Payout rating", score: 4.3, color: "#00C2A8" },
    { name: "Positive solutions", score: 4.1, color: "#00C2A8" },
  ],
};

const reviews = [
  {
    name: "Julia, Berlin",
    date: "Jan 11",
    rating: 4,
    title: "Moved here from another insurance company",
    content:
      "Great car insurance company! Efficient and reliable service. Quick claims processing and excellent customer support. Affordable premiums and a wide range of coverage options",
  },
  {
    name: "Kim, Frankfurt",
    date: "Jan 11",
    rating: 3,
    title: "Decent Car Insurance Company with Room for Improvement",
    content:
      "Decent car insurance company. Average service and claims processing time. Customer support could be better. Premiums are somewhat affordable, but coverage options are limited.",
  },
];

export default function ReviewPage() {
  return (
    <div className="review-wrapper">
      {/* Main Heading */}
      <h1 className="main-heading">⭐ Reviews</h1>

      {/* Left Summary */}
      <div className="summary-box">
        <h2>Reviews and ratings</h2>
        <div className="average-score">{ratings.average.toFixed(1).replace('.', ',')}</div>
        <div className="stars">
          {"★★★★★".slice(0, Math.floor(ratings.average)) +
            (ratings.average % 1 >= 0.5 ? "½" : "")}
        </div>
        <p className="based-on">Based on {ratings.total} ratings</p>

        <div className="category-bars">
          {ratings.categories.map((cat, idx) => (
            <div key={idx} className="category-bar">
              <div className="label">{cat.name}</div>
              <div className="bar-container">
                <div
                  className="bar-fill"
                  style={{
                    width: `${(cat.score / 5) * 100}%`,
                    backgroundColor: cat.color,
                  }}
                />
              </div>
              <div className="score">{cat.score}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Reviews */}
      <div className="reviews-box">
        <div className="reviews-header">
          <h3>Reviews <span>153</span></h3>
          <div className="filters">
            <select><option>Verified</option></select>
            <select><option>All ratings</option></select>
          </div>
        </div>

        {reviews.map((rev, i) => (
          <div key={i} className="review-card">
            <div className="review-title-line">
              <strong>{rev.name}</strong>
              <span className="date">{rev.date}</span>
            </div>
            <div className="review-stars">
              {"★".repeat(rev.rating) + "☆".repeat(5 - rev.rating)}
            </div>
            <p className="review-title">{rev.title}</p>
            <p className="review-content">{rev.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
