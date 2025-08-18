import React, { useRef, useEffect, useState } from "react";
import "./Placement.css";

const placementStats = {
  studentsPlaced: 1200,
  companiesVisited: 150,
  highestPackage: 32,
};

const enrollmentStats = {
  mca: 500,
  mba: 300,
  mbaDm: 200,
};

const Placement = () => {
  const placementSectionRef = useRef(null);
  const [isPlacementVisible, setIsPlacementVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsPlacementVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    if (placementSectionRef.current) {
      observer.observe(placementSectionRef.current);
    }

    return () => {
      if (placementSectionRef.current) {
        observer.unobserve(placementSectionRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={placementSectionRef}
      className={`placement-section ${isPlacementVisible ? "animate-visible" : ""}`}
    >
      <h2 className="placement-title">🎓 Student Success & Placement Record</h2>
      <div className="placement-stats">
        <div className="stat-item">
          <h3>{placementStats.studentsPlaced}+</h3>
          <p>Students Placed</p>
        </div>
        <div className="stat-item">
          <h3>{placementStats.companiesVisited}+</h3>
          <p>Companies Visited</p>
        </div>
        <div className="stat-item">
          <h3>{placementStats.highestPackage} LPA</h3>
          <p>Highest Package</p>
        </div>
      </div>

      <h2 className="placement-title">📊 Course Enrollment (2021 - 2024)</h2>
      <div className="placement-stats">
        <div className="stat-item">
          <h3>{enrollmentStats.mca}+</h3>
          <p>MCA Students</p>
        </div>
        <div className="stat-item">
          <h3>{enrollmentStats.mba}+</h3>
          <p>MBA Students</p>
        </div>
        <div className="stat-item">
          <h3>{enrollmentStats.mbaDm}+</h3>
          <p>MBA-DM Students</p>
        </div>
      </div>
    </div>
  );
};

export default Placement;
