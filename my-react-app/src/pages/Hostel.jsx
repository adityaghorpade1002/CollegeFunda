import React, { useState, useEffect } from "react";
import "./Hostel.css";

const hostelData = {
  boys: {
    capacity: 800,
    occupied: 720,
    available: 80,
    floors: 8,
    rooms: [
      { id: 1, type: "Single", price: 18000, beds: 1, features: ["Attached bathroom", "Study table", "Wardrobe", "Wi-Fi"] },
      { id: 2, type: "Double", price: 12000, beds: 2, features: ["Shared bathroom", "Study tables", "Wardrobes", "Wi-Fi"] },
      { id: 3, type: "Triple", price: 9000, beds: 3, features: ["Common bathroom", "Study area", "Storage space", "Wi-Fi"] },
      { id: 4, type: "Quad", price: 7000, beds: 4, features: ["Common bathroom", "Shared study area", "Lockers", "Wi-Fi"] }
    ]
  },
  girls: {
    capacity: 600,
    occupied: 540,
    available: 60,
    floors: 6,
    rooms: [
      { id: 1, type: "Single", price: 18000, beds: 1, features: ["Attached bathroom", "Study table", "Wardrobe", "Wi-Fi"] },
      { id: 2, type: "Double", price: 12000, beds: 2, features: ["Shared bathroom", "Study tables", "Wardrobes", "Wi-Fi"] },
      { id: 3, type: "Triple", price: 9000, beds: 3, features: ["Common bathroom", "Study area", "Storage space", "Wi-Fi"] },
      { id: 4, type: "Quad", price: 7000, beds: 4, features: ["Common bathroom", "Shared study area", "Lockers", "Wi-Fi"] }
    ]
  }
};

const amenities = [
  "📶 High-Speed Wi-Fi",
  "🧺 Laundry Service",
  "🍽 Mess Facility",
  "💪 Fitness Center",
  "🔒 24/7 Security",
  "📚 Study Rooms",
  "🎮 Recreation Room",
  "🏥 Medical Facility",
  "🚿 Hot Water",
  "❄️ Air Conditioning",
  "📺 Common TV Room",
  "🅿️ Parking Space"
];

const rules = [
  {
    title: "Entry Timings",
    description: "Entry allowed till 10:00 PM on weekdays, 11:00 PM on weekends"
  },
  {
    title: "Visitor Policy",
    description: "Visitors allowed till 7:00 PM with proper registration"
  },
  {
    title: "Prohibited Items",
    description: "No smoking, alcohol, or illegal substances inside hostel premises"
  },
  {
    title: "Quiet Hours",
    description: "Maintain silence after 10:00 PM for study environment"
  },
  {
    title: "Cleanliness",
    description: "Keep rooms and common areas clean and tidy"
  },
  {
    title: "Damage Policy",
    description: "Any damage to hostel property will be charged separately"
  }
];

export default function Hostel() {
  const [selectedHostel, setSelectedHostel] = useState("boys");
  const [animateCards, setAnimateCards] = useState(false);

  const data = hostelData[selectedHostel];
  const occupancyRate = Math.round((data.occupied / data.capacity) * 100);

  useEffect(() => {
    setAnimateCards(true);
    const timer = setTimeout(() => setAnimateCards(false), 1000);
    return () => clearTimeout(timer);
  }, [selectedHostel]);

  const handleHostelChange = (hostelType) => {
    setSelectedHostel(hostelType);
  };

  return (
    <div className="hostel-container">
      <header className="hostel-header">
        <h1>🏨 Hostel Information</h1>
        <p>Comfortable and secure accommodation with modern amenities for students</p>
      </header>

      <div className="hostel-tabs">
        <button
          className={`tab-btn ${selectedHostel === "boys" ? "active" : ""}`}
          onClick={() => handleHostelChange("boys")}
        >
          👨 Boys Hostel
        </button>
        <button
          className={`tab-btn ${selectedHostel === "girls" ? "active" : ""}`}
          onClick={() => handleHostelChange("girls")}
        >
          👩 Girls Hostel
        </button>
      </div>

      <section className="hostel-details">
        <div className="stats-grid">
          <div className={`stat-card ${animateCards ? "animate" : ""}`}>
            <h3>{data.capacity}</h3>
            <p>Total Capacity</p>
          </div>
          <div className={`stat-card ${animateCards ? "animate" : ""}`}>
            <h3>{data.occupied}</h3>
            <p>Currently Occupied</p>
          </div>
          <div className={`stat-card ${animateCards ? "animate" : ""}`}>
            <h3>{data.available}</h3>
            <p>Available Rooms</p>
          </div>
          <div className={`stat-card ${animateCards ? "animate" : ""}`}>
            <h3>{data.floors}</h3>
            <p>Total Floors</p>
          </div>
        </div>

        <div className="occupancy-section">
          <h3>Occupancy Rate: {occupancyRate}%</h3>
          <div className="occupancy-bar">
            <div 
              className="occupancy-fill" 
              style={{ width: `${occupancyRate}%` }}
            ></div>
          </div>
        </div>

        <h2 className="section-title">Room Options</h2>
        <div className="room-grid">
          {data.rooms.map((room) => (
            <div key={room.id} className="room-card">
              <h4>{room.type} Room</h4>
              <div className="room-price">₹{room.price.toLocaleString()}/year</div>
              <ul className="room-features">
                <li>{room.beds} Bed{room.beds > 1 ? 's' : ''}</li>
                {room.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="section-title">Amenities</h2>
        <div className="amenities-grid">
          {amenities.map((amenity, index) => (
            <div key={index} className="amenity-card">
              {amenity}
            </div>
          ))}
        </div>

        <h2 className="section-title">Hostel Rules & Guidelines</h2>
        <div className="rules-grid">
          {rules.map((rule, index) => (
            <div key={index} className="rule-card">
              <h4>{rule.title}</h4>
              <p>{rule.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}