import React from "react";
import "./Info.css";

const Info = ({ university, activeTab, showAll }) => {
  return (
    (showAll || activeTab === "Info") && (
      <div className="info-section">

        <h2 className="info-heading">{university.name} – Latest Updates</h2>
        <ul className="info-list">
          <li>
            <span className="info-date">Aug 2025:</span> Admissions are currently open for various UG and PG programs at <strong>{university.name}</strong>. The application deadline for B.Tech and M.Tech programs is approaching fast.
          </li>
          <li>
            <span className="info-date">Jul 2025:</span> <strong>{university.name}</strong> ranked among the top 3 engineering institutes in India by NIRF and Times Higher Education Global Rankings.
          </li>
          <li>
            <span className="info-date">Jun 2025:</span> The placement season concluded with top companies like Google, Microsoft, and Apple recruiting students with packages up to ₹1.5 Cr per annum.
          </li>
          <li>
            <span className="info-date">May 2025:</span> IIT Bombay has announced a new School of Artificial Intelligence to promote interdisciplinary research and innovation.
          </li>
          <li>
            <span className="info-date">Apr 2025:</span> The institute organized its annual technical fest “Techfest 2025,” which witnessed participation from over 200+ colleges across India.
          </li>
          <li>
            <span className="info-date">Mar 2025:</span> A Memorandum of Understanding (MoU) has been signed between <strong>{university.name}</strong> and Stanford University for a student exchange program starting next academic year.
          </li>
          <li>
            <span className="info-date">Feb 2025:</span> New hostel blocks inaugurated with modern facilities for increased intake capacity and student comfort.
          </li>
          <li>
            <span className="info-date">Jan 2025:</span> Winter internships and semester exchange programs for international universities saw a 35% increase in participation.
          </li>
        </ul>
      </div>
    )
  );
};

export default Info;
