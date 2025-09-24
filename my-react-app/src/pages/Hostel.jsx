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
      <header className="hostel-header">
        <h1>Hostel Information</h1>
        <p>Comfortable and secure accommodation with modern amenities</p>
      </header>

      <div className="hostel-tabs">
  <div className="toggle-wrapper">
    <div
      className={`toggle-bg ${selectedHostel === "Boys" ? "left" : "right"}`}
    ></div>
    <button
      className={selectedHostel === "Boys" ? "active" : ""}
      onClick={() => setSelectedHostel("Boys")}
    >
      👨 Boys Hostel
    </button>
    <button
      className={selectedHostel === "Girls" ? "active" : ""}
      onClick={() => setSelectedHostel("Girls")}
    >
      👩 Girls Hostel
    </button>
  </div>
</div>


      <section className="hostel-details">
        <h2>{selectedHostel} Hostel</h2>
        <p>
          Total Capacity: <strong>{data.capacity}</strong> Students
        </p>
        <p>
          Current Occupancy: <strong>{data.occupied}</strong> Students
        </p>
        <p className="occupancy">Occupancy Rate: {occupancyRate}%</p>

        <h3>Room Options</h3>
        <div className="room-grid">
          <div className="room-card">
            <h4>Single Room</h4>
            <p className="fee">₹18,000 / year</p>
            <ul>
              <li>Private room</li>
              <li>Attached bathroom</li>
            </ul>
          </div>
          <div className="room-card">
            <h4>Double Sharing</h4>
            <p className="fee">₹12,000 / year</p>
            <ul>
              <li>Shared with 1 person</li>
              <li>Common bathroom</li>
            </ul>
          </div>
          <div className="room-card">
            <h4>Triple Sharing</h4>
            <p className="fee">₹9,000 / year</p>
            <ul>
              <li>Shared with 2 people</li>
              <li>Common bathroom</li>
            </ul>
          </div>
          <div className="room-card">
            <h4>Quad Sharing</h4>
            <p className="fee">₹7,000 / year</p>
            <ul>
              <li>Shared with 3 people</li>
              <li>Common bathroom</li>
            </ul>
          </div>
        </div>

        <h3>Amenities</h3>
        <div className="amenities-grid">
          <span>📶 Wi-Fi</span>
          <span>🧺 Laundry</span>
          <span>🍽 Mess</span>
          <span>💪 Gym</span>
          <span>🔒 24/7 Security</span>
        </div>

        <h3>Hostel Rules</h3>
        <ul className="rules-list">
          <li>Entry allowed till 10 PM</li>
          <li>Visitors allowed till 7 PM</li>
          <li>No smoking or alcohol inside hostel</li>
          <li>Quiet hours after 10 PM</li>
        </ul>
      </section>
    </div>
  );
}
