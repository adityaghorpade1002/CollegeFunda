import React from "react";
import "./FeatureCards.css";

export default function FeatureCards() {
  return (
    <div>
      {/* Explore Programs Section */}
      <div className="explore-programs-section">
        <h2 className="explore-heading">Explore Programs</h2>
        <div className="program-tags-scroll">
          <span className="program-tag">All</span>
          <span className="program-tag">BE/B.Tech</span>
          <span className="program-tag">MBA/PGDM</span>
          <span className="program-tag">MBBS</span>
          <span className="program-tag">ME/M.Tech</span>
          <span className="program-tag">B.Sc</span>
          <span className="program-tag">BA</span>
          <span className="program-tag">B.Com</span>
          <span className="program-tag">BCA</span>
          <span className="program-tag">BBA/BMS</span>
          <span className="program-tag">B.Sc (Nursing)</span>
          <button className="scroll-arrow">→</button>
        </div>
      </div>

      {/* Feature Cards Section */}
      <div className="feature-container">
        {/* Row 1 */}
        <div className="feature-card">
          <div className="feature-header">
            <h2>Ranking</h2>
            <img src="/images/compare.jpeg" alt="Ranking" />
          </div>
          <p>College ranked based on real data</p>
          <div className="tags">
            <span>Collegedunia - 1942</span>
            <span>Indiatoday - 1800</span>
            <span>IIRF - 1723</span>
            <span>Outlook - 1320</span>
          </div>
          <a href="#">Top Ranked Colleges in India &rsaquo;</a>
        </div>

        <div className="feature-card">
          <div className="feature-header">
            <h2>Find Colleges</h2>
            <img src="/images/rankings.jpeg" alt="Compare Colleges" />
          </div>
          <p>Discover 19000+ colleges via preferences</p>
          <div className="tags">
            <span>Best MBA colleges in India</span>
            <span>Best BTech colleges in India</span>
          </div>
          <a href="#">Discover Top Colleges in India &rsaquo;</a>
        </div>

        <div className="feature-card">
          <div className="feature-header">
            <h2>Compare Colleges</h2>
            <img src="/images/predictor.jpeg" alt="Compare Colleges" />
          </div>
          <p>Compare on the basis of rank, fees, etc.</p>
          <div className="compare-list">
            <div>
              <span>IIT Madras</span> <b>vs</b> <span>IIT Delhi</span>
              <p className="subtext">BE/B.Tech</p>
            </div>
            <div>
              <span>IIT Madras</span> <b>vs</b> <span>IIT Bombay</span>
              <p className="subtext">BE/B.Tech</p>
            </div>
          </div>
          <a href="#">Compare Colleges &rsaquo;</a>
        </div>

        {/* Row 2 */}
        <div className="feature-card">
          <div className="feature-header">
            <h2>Exams</h2>
            <img src="/images/exams.png" alt="Exams" />
          </div>
          <p>Know more about your exams</p>
          <div className="tags">
            <span>B.Com</span>
            <span>B.Sc</span>
            <span>B.Sc (Nursing)</span>
            <span>BA</span>
            <span>BBA/BMS</span>
            <span>BCA</span>
            <span>BE/B.Tech</span>
          </div>
          <a href="#">Check All Entrance Exams in India &rsaquo;</a>
        </div>

        <div className="feature-card">
          <div className="feature-header">
            <h2>College Predictor</h2>
            <img src="/images/college-search.jpeg" alt="College Predictor" />
          </div>
          <p>Know your college admission chances</p>
          <div className="tags">
            <span>CUET</span>
            <span>NEET</span>
            <span>AYUSH NEET Counselling</span>
            <span>JEE Advanced</span>
          </div>
          <a href="#">Find Where you may get Admission &rsaquo;</a>
        </div>

        <div className="feature-card">
          <div className="feature-header">
            <h2>Course Finder</h2>
            <img src="/images/courses.png" alt="Course Finder" />
          </div>
          <p>Discover top courses in Indian Colleges 2025</p>
          <div className="tags">
            <span>BE/B.Tech - 951</span>
            <span>MBA/PGDM - 1140</span>
            <span>ME/M.Tech - 1229</span>
            <span>B.Sc - 1057</span>
          </div>
          <a href="#">Get Top Courses in Indian Colleges &rsaquo;</a>
        </div>
      </div>
    </div>
  );
}
