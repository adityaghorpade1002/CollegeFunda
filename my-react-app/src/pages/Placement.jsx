import React from 'react';
import './Placement.css';

const Placements = () => {
  const yearWiseData = [
    { year: '2023-24', percentage: 94 },
    { year: '2022-23', percentage: 91 },
    { year: '2021-22', percentage: 88 },
    { year: '2020-21', percentage: 85 },
  ];

  const recruiters = [
    'Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'Wipro',
    'Accenture', 'IBM', 'Cognizant', 'Deloitte', 'KPMG', 'EY'
  ];

  return (
    <div className="placements-container">
      {/* Placements Summary */}
      <div className="placements-summary">
        <h2>Placements & Companies</h2>
        <p>Empowering careers through industry partnerships and exceptional placement opportunities</p>
        <div className="placements-stats">
          <div className="stat-box"><h3>12.5</h3><p>Average Package (LPA)</p></div>
          <div className="stat-box"><h3>45.0</h3><p>Highest Package (LPA)</p></div>
          <div className="stat-box"><h3>94%</h3><p>Placement Rate</p></div>
          <div className="stat-box"><h3>150+</h3><p>Recruiting Companies</p></div>
        </div>
      </div>

      {/* Recruiters */}
      <div className="recruiters">
        <h3>Top Recruiters</h3>
        <div className="recruiter-list">
          {recruiters.map((company, index) => (
            <div className="company-box" key={index}>{company}</div>
          ))}
        </div>
        <button className="view-all">View All Companies</button>
      </div>

      {/* Year-wise Placement Record */}
      <div className="year-wise">
        <h3>Year-wise Placement Record</h3>
        {yearWiseData.map((data, index) => (
          <div className="year-row" key={index}>
            <span>{data.year}</span>
            <div className="progress-bar">
              <div className="fill" style={{ width: `${data.percentage}%` }}></div>
            </div>
            <span>{data.percentage}%</span>
          </div>
        ))}
      </div>

      {/* Internship Support */}
      <div className="internship">
        <h3>Internship Support</h3>
        <ul>
          <li><strong>Summer Internships:</strong> 8-12 week programs with leading companies</li>
          <li><strong>Industry Projects:</strong> Real-world problem solving with corporate partners</li>
          <li><strong>Pre-Placement Offers:</strong> Direct conversion from internships to full-time roles</li>
          <li><strong>Mentorship Program:</strong> Guidance from industry professionals and alumni</li>
        </ul>
        <div className="internship-rate">
          <h3>85%</h3>
          <p>Students secure internships</p>
        </div>
      </div>
    </div>
  );
};

export default Placements;
