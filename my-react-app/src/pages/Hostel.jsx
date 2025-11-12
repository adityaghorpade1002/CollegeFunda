import React, { useState } from "react";
import "./Hostel.css";

const hostelData = {
  Boys: { capacity: 800, occupied: 720 },
  Girls: { capacity: 600, occupied: 540 },
};

export default function Hostel() {
  const [selectedHostel, setSelectedHostel] = useState("Boys");
  const data = hostelData[selectedHostel];
  const occupancyRate = Math.round((data.occupied / data.capacity) * 100);

  return (
    <div className="hostel-container">
      {/* Header Section */}
      <header className="hostel-header">
        <h1 className="title">Hostel Accommodation</h1>
        <p className="subtitle">
          Comfortable, secure, and well-equipped hostels for all students
        </p>
      </header>

      {/* Toggle Tabs */}
      <div className="hostel-tabs">
        <div className="toggle-wrapper">
          <div
            className={`toggle-bg ${
              selectedHostel === "Boys" ? "left" : "right"
            }`}
          ></div>
          <button
            className={`toggle-btn ${
              selectedHostel === "Boys" ? "active" : ""
            }`}
            onClick={() => setSelectedHostel("Boys")}
          >
            👨 Boys Hostel
          </button>
          <button
            className={`toggle-btn ${
              selectedHostel === "Girls" ? "active" : ""
            }`}
            onClick={() => setSelectedHostel("Girls")}
          >
            👩 Girls Hostel
          </button>
        </div>
      </div>

      {/* Hostel Info Section */}
      <section className="hostel-details">
        <h2 className="section-title">{selectedHostel} Hostel Overview</h2>
        <div className="info-grid">
          <div className="info-item">
            <p>Total Capacity</p>
            <strong>{data.capacity} Students</strong>
          </div>
          <div className="info-item">
            <p>Currently Occupied</p>
            <strong>{data.occupied} Students</strong>
          </div>
          <div className="info-item">
            <p>Occupancy Rate</p>
            <strong>{occupancyRate}%</strong>
          </div>
        </div>

        {/* Room Options */}
        <h3 className="section-subtitle">Room Options</h3>
        <div className="room-grid">
          {[
            {
              title: "Single Room",
              fee: "₹18,000 / year",
              features: ["Private room", "Attached bathroom"],
            },
            {
              title: "Double Sharing",
              fee: "₹12,000 / year",
              features: ["Shared with 1 person", "Common bathroom"],
            },
            {
              title: "Triple Sharing",
              fee: "₹9,000 / year",
              features: ["Shared with 2 people", "Common bathroom"],
            },
            {
              title: "Quad Sharing",
              fee: "₹7,000 / year",
              features: ["Shared with 3 people", "Common bathroom"],
            },
          ].map((room, index) => (
            <div key={index} className="room-card">
              <h4>{room.title}</h4>
              <p className="fee">{room.fee}</p>
              <ul>
                {room.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Amenities */}
        <h3 className="section-subtitle">Amenities</h3>
        <div className="amenities-grid">
          {["📶 Wi-Fi", "🧺 Laundry", "🍽 Mess", "💪 Gym", "🔒 24/7 Security"].map(
            (amenity, i) => (
              <span key={i} className="amenity-item">
                {amenity}
              </span>
            )
          )}
        </div>

        {/* Rules */}
        <h3 className="section-subtitle">Hostel Rules</h3>
        <ul className="rules-list">
          <li>Entry allowed until 10:00 PM</li>
          <li>Visitors permitted until 7:00 PM</li>
          <li>Smoking or alcohol consumption is strictly prohibited</li>
          <li>Maintain quiet hours after 10:00 PM</li>
        </ul>
      </section>
    </div>
  );
}
