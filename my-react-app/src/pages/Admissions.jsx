import React from "react";
import "./Admissions.css";

export default function Admissions() {
  return (
    <div className="admission-container">
      <header className="admission-header">
        <h1><b>Admission Information</b></h1>
        <p>
          Get complete details about the admission process, eligibility,
          important dates, and required documents for your chosen college.
        </p>
      </header>

      {/* Admission Steps */}
      <section className="admission-section">
        <h2>Admission Process</h2>
        <ol className="admission-steps">
          <li>Register online through the official portal.</li>
          <li>Fill out the application form with personal and academic details.</li>
          <li>Upload required documents and recent passport-size photo.</li>
          <li>Pay the application fee online.</li>
          <li>Download and save the confirmation receipt.</li>
          <li>Appear for entrance exam / counseling if applicable.</li>
          <li>Confirm admission by paying the first installment of fees.</li>
        </ol>
      </section>

      {/* Eligibility Criteria */}
      <section className="admission-section">
        <h2>Eligibility Criteria</h2>
        <ul className="eligibility-list">
          <li>Minimum 50% aggregate in 10+2 or equivalent (for UG courses).</li>
          <li>Graduation degree with minimum 50% marks (for PG courses).</li>
          <li>Valid entrance exam score (if required by the program).</li>
          <li>Proof of age, nationality, and character certificate.</li>
        </ul>
      </section>

      {/* Important Dates */}
      <section className="admission-section">
        <h2>Important Dates</h2>
        <table className="dates-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Application Start</td>
              <td>March 1, 2025</td>
            </tr>
            <tr>
              <td>Last Date to Apply</td>
              <td>April 30, 2025</td>
            </tr>
            <tr>
              <td>Entrance Exam</td>
              <td>May 15, 2025</td>
            </tr>
            <tr>
              <td>Results Declaration</td>
              <td>June 5, 2025</td>
            </tr>
            <tr>
              <td>Final Admission</td>
              <td>July 2025</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Documents Required */}
      <section className="admission-section">
        <h2>Documents Required</h2>
        <div className="documents-grid">
          <span>📄 Application Form Printout</span>
          <span>🆔 Identity Proof (Aadhar / Passport)</span>
          <span>📚 Mark Sheets (10th, 12th, Graduation)</span>
          <span>🖼 Passport-size Photographs</span>
          <span>🏠 Address Proof</span>
          <span>🧾 Caste/Category Certificate (if applicable)</span>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="admission-section">
        <h2>Fee Structure</h2>
        <table className="fee-table">
          <thead>
            <tr>
              <th>Program</th>
              <th>Annual Fee</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Bachelor of Computer Applications (BCA)</td>
              <td>₹ 45,000</td>
            </tr>
            <tr>
              <td>Master of Computer Applications (MCA)</td>
              <td>₹ 65,000</td>
            </tr>
            <tr>
              <td>Bachelor of Business Administration (BBA)</td>
              <td>₹ 40,000</td>
            </tr>
            <tr>
              <td>MBA</td>
              <td>₹ 85,000</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Call to Action */}
      <section className="admission-cta">
        <h2>Ready to Apply?</h2>
        <p>
          Click below to start your admission process and secure your seat today.
        </p>
        <button className="apply-btn">Apply Now</button>
      </section>
    </div>
  );
}