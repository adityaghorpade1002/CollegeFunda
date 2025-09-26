import React, { useState, useEffect } from 'react';
import './Placement.css';
import { useAuth } from '../context/AuthContext';
import { getPlacementData } from '../api/Placement';

const Placements = ({ collegeId }) => {
  const [placementData, setPlacementData] = useState(null);
  const { isAuthenticated, openLoginModal } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // STEP 1: Add new state to track visibility
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (!collegeId) {
      setLoading(false);
      return;
    }
    const loadPlacementData = async () => {
      try {
        setLoading(true);
        const data = await getPlacementData(collegeId);
        setPlacementData(data);
      } catch (err) {
        setError("Failed to load placement data.");
      } finally {
        setLoading(false);
      }
    };
    loadPlacementData();
  }, [collegeId]);

  if (loading) return <div>Loading placement data...</div>;
  if (error) return <div>{error}</div>;
  if (!placementData || placementData.recruiterCount === 0) {
    return <div>No placement data available for this college.</div>;
  }

  // STEP 2: Conditionally slice the recruiters array based on the 'showAll' state
  const companiesToShow = showAll
    ? placementData.recruiters
    : placementData.recruiters.slice(0, 5);

  return (
    <div className={`placements-wrapper ${!isAuthenticated ? 'blurred' : ''}`}>
      {!isAuthenticated && (
        <div className="login-overlay">
          <h3>Please Login to view placement details!</h3>
          <button className="login-prompt-button" onClick={openLoginModal}>
            Login
          </button>
        </div>
      )}
      <div className="placements-container">
        <div className="placements-summary">
          <h2>Placements & Companies</h2>
          <p>Empowering careers through industry partnerships and exceptional placement opportunities</p>
          <div className="placements-stats">
            <div className="stat-box"><h3>{placementData.averagePackage}</h3><p>Average Package (LPA)</p></div>
            <div className="stat-box"><h3>{placementData.highestPackage}</h3><p>Highest Package (LPA)</p></div>
            <div className="stat-box"><h3>{placementData.latestPlacementRate}</h3><p>Placement Rate</p></div>
            <div className="stat-box"><h3>{placementData.recruiterCount}+</h3><p>Recruiting Companies</p></div>
          </div>
        </div>

        <div className="recruiters">
          <h3>Top Recruiters</h3>
          <div className="recruiter-list">
            {/* STEP 3: Map over the new 'companiesToShow' array */}
            {companiesToShow.map((company) => (
              <div className="company-box" key={company.name}>
                {company.logo && <img src={company.logo} alt={`${company.name} Logo`} className="company-logo" />}
                <p>{company.name}</p>
              </div>
            ))}
          </div>

          {/* STEP 4: Update the button to change the state and only show when needed */}
          {!showAll && placementData.recruiterCount > 5 && (
            <button className="view-all" onClick={() => setShowAll(true)}>
              View All Companies
            </button>
          )}

        </div>

        <div className="year-wise">
          <h3>Year-wise Placement Record</h3>
          {placementData.yearWiseData.map((data, index) => (
            <div className="year-row" key={index}>
              <span>{data.year}</span>
              <div className="progress-bar">
                <div className="fill" style={{ width: `${data.percentage}%` }}></div>
              </div>
              <span>{data.percentage}%</span>
            </div>
          ))}
        </div>

        <div className="internship">
          <h3>Internship Support</h3>
          <p>{placementData.internshipSupport}</p>
        </div>
      </div>
    </div>
  );
};

export default Placements;