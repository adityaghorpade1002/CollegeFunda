import React, { useState, useEffect } from 'react';
import './Placement.css';
import { useAuth } from '../context/AuthContext';
import { getPlacementData } from '../api/Placement';
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";

const Placements = ({ collegeId }) => {
  const { isAuthenticated, openLoginModal, isLoginModalOpen, closeLoginModal } = useAuth();

  const [placementData, setPlacementData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const [showRegisterModal, setShowRegisterModal] = useState(false);

  useEffect(() => {
    if (!collegeId) {
      setLoading(false);
      return;
    }
    (async () => {
      try {
        setLoading(true);
        const data = await getPlacementData(collegeId);
        setPlacementData(data);
      } catch (err) {
        setError("Failed to load placement data.");
      } finally {
        setLoading(false);
      }
    })();
  }, [collegeId]);

  const companiesToShow = showAll
    ? placementData?.recruiters ?? []
    : placementData?.recruiters?.slice(0, 5) ?? [];

  return (
    <>
      {/* ✅ LOGIN MODAL */}
      {isLoginModalOpen && (
        <LoginPage
          onClose={closeLoginModal}
          onOpenRegister={(e) => {
            e.preventDefault();
            closeLoginModal();     // close login
            setShowRegisterModal(true); // open register
          }}
        />
      )}

      {/* ✅ REGISTER MODAL */}
      {showRegisterModal && (
        <RegisterPage
          onClose={() => setShowRegisterModal(false)}
          onOpenLogin={(e) => {
            e.preventDefault();
            setShowRegisterModal(false);
            openLoginModal();      // open login again
          }}
        />
      )}

      {/* ✅ MAIN PAGE */}
      <div className={`placements-wrapper ${!isAuthenticated ? 'blurred' : ''}`}>
        {!isAuthenticated && (
          <div className="login-overlay">
            <h3>Please Login to view placement details!</h3>
            <button className="login-prompt-button" onClick={openLoginModal}>
              Login
            </button>
          </div>
        )}

        {loading && <div>Loading placement data...</div>}
        {error && <div>{error}</div>}
        {!loading && !error && placementData && (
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
                {companiesToShow.map((company) => (
                  <div className="company-box" key={company.name}>
                    {company.logo && <img src={company.logo} alt="" className="company-logo" />}
                    <p>{company.name}</p>
                  </div>
                ))}
              </div>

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
        )}
      </div>
    </>
  );
};

export default Placements;
