import React from "react";
import "./Placement.css";

const Placements = () => {
  const stats = [
    { label: "Average Package (LPA)", value: "12.5" },
    { label: "Highest Package (LPA)", value: "45.0" },
    { label: "Placement Rate", value: "94%" },
    { label: "Recruiting Companies", value: "150+" },
  ];

  const recruiters = [
    "Google",
    "Microsoft",
    "Amazon",
    "TCS",
    "Infosys",
    "Wipro",
    "Accenture",
    "IBM",
    "Cognizant",
    "Deloitte",
    "KPMG",
    "EY",
  ];

  const yearWiseData = [
    { year: "2023-24", percentage: 94 },
    { year: "2022-23", percentage: 91 },
    { year: "2021-22", percentage: 88 },
    { year: "2020-21", percentage: 85 },
  ];

  const internships = [
    "Summer Internships: 8-12 week programs with leading companies",
    "Industry Projects: Real-world problem solving with corporate partners",
    "Pre-Placement Offers: Conversion from internships to full-time roles",
    "Mentorship Program: Guidance from industry professionals and alumni",
  ];

  return (
    <div className="placements-wrapper">
      {/* Stats Cards */}
      <div className="placements-stats-cards">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <h2>{stat.value}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Top Recruiters */}
      <div className="placements-recruiters">
        <h3>Top Recruiters</h3>
        <div className="recruiters-scroll">
          {recruiters.map((company, index) => (
            <div className="recruiter-card" key={index}>
              {company}
            </div>
          ))}
        </div>
      </div>

      {/* Year-wise Placement */}
      <div className="placements-yearwise">
        <h3>Year-wise Placement Record</h3>
        {yearWiseData.map((data, index) => (
          <div className="year-progress" key={index}>
            <span className="year-label">{data.year}</span>
            <div className="progress-container">
              <div
                className="progress-fill"
                style={{ width: `${data.percentage}%` }}
              ></div>
            </div>
            <span className="year-percentage">{data.percentage}%</span>
          </div>
        ))}
      </div>

      {/* Internship Section */}
      <div className="placements-internships">
        <h3>Internship Support</h3>
        <ul>
          {internships.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Placements;
