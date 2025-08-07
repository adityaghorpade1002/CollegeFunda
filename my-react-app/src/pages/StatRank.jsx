import React from "react";
import "./StatRank.css";

const stats = [
  { icon: "fas fa-trophy", number: "6+", label: "Major Rankings" },
  { icon: "fas fa-arrow-up", number: "25%", label: "Improvement" },
  { icon: "fas fa-globe", number: "Top 500", label: "Globally" },
  { icon: "fas fa-medal", number: "A++", label: "NAAC Grade" },
];

const StatRank = () => {
  return (
    <div className="stats-section-v2">
      <div className="stats-container">
        <h2 className="stats-title">Our Ranking Achievements</h2>
        <div className="stats-grid-v2">
          {stats.map((stat, index) => (
            <div className="stat-card" key={index}>
              <div className="stat-icon-v2">
                <i className={stat.icon}></i>
              </div>
              <div className="stat-content">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatRank;
