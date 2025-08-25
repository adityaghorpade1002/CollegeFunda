import React, { useState } from "react";
import "./Facilities.css";

const facilitiesData = [
  {
    id: 1,
    title: "Library",
    description: "State-of-the-art library with extensive collection",
    category: "Academic",
    icon: "/images/library.jpeg",
    details: {
      capacity: "500+ seats",
      books: "50,000+ books",
      journals: "200+ research journals",
      amenities: ["Digital catalog", "Reading rooms", "E-library access"]
    }
  },
  {
    id: 2,
    title: "Computer Labs",
    description: "Modern computer laboratories equipped with latest technology",
    category: "Academic",
    icon: "/images/computer.jpg",
    details: {
      computers: "150+ high-performance PCs",
      software: ["MATLAB", "AutoCAD", "Python IDE"],
      amenities: ["24/7 Access", "Air-conditioned rooms"]
    }
  },
  {
    id: 3,
    title: "Classrooms",
    description: "Modern classrooms equipped with digital teaching aids",
    category: "Academic",
    icon: "/images/classroom.jpeg",
    details: {
      capacity: "50-100 seats per classroom",
      technology: ["Smart boards", "Projectors", "Wi-Fi enabled"],
      amenities: ["Ergonomic seating", "Air conditioning", "Acoustic design"]
    }
  },
  {
    id: 4,
    title: "Wi-Fi Network",
    description: "Campus-wide high-speed wireless internet",
    category: "Technology",
    icon: "/images/wifi.png",
    details: {
      coverage: "100% campus coverage",
      speed: "1 Gbps backbone",
      amenities: ["Secure login", "Guest network support"]
    }
  },
  {
    id: 5,
    title: "Sports Complex",
    description: "Indoor and outdoor sports facilities",
    category: "Recreation",
    icon: "/images/sports.jpeg",
    details: {
      courts: ["Basketball", "Badminton", "Tennis"],
      amenities: ["Gymnasium", "Swimming pool", "Changing rooms"]
    }
  },
  {
    id: 6,
    title: "Medical Center",
    description: "On-campus healthcare and emergency services",
    category: "Healthcare",
    icon: "/images/medical.jpeg",
    details: {
      doctors: "5 full-time doctors",
      emergency: "24/7 Ambulance service",
      amenities: ["Pharmacy", "First aid center", "Counseling room"]
    }
  },
  {
    id: 7,
    title: "Auditorium Hall",
    description: "Large auditorium for events, seminars, and cultural programs",
    category: "Events",
    icon: "/images/auditorium.jpeg",
    details: {
      capacity: "1200+ seating",
      stage: "Fully equipped with modern audio-visual systems",
      amenities: ["Air-conditioned", "Green rooms", "High-quality sound system", "LED screens"]
    }
  },
  {
    id: 8,
    title: "Student Support Services",
    description: "Dedicated support for student welfare and guidance",
    category: "Support",
    icon: "/images/support.jpeg",
    details: {
      offices: ["Counseling Center", "Career Guidance Cell", "Grievance Redressal"],
      amenities: ["24/7 Helpline", "Information desk", "Student lounge"]
    }
  },
  {
    id: 9,
    title: "Canteen",
    description: "Hygienic canteen serving fresh and healthy meals",
    category: "Support",
    icon: "/images/canteen.jpeg",
    details: {
      capacity: "300+ seating",
      menu: ["Breakfast", "Lunch", "Snacks", "Beverages"],
      amenities: ["Air-conditioned dining area", "Vending machines", "Pure drinking water"]
    }
  },
  {
    id: 10,
    title: "Transport Facility",
    description: "Reliable and safe transport service for students and staff",
    category: "Support",
    icon: "/images/transport.jpeg",
    details: {
      buses: "40+ buses covering city & suburbs",
      safety: ["GPS Tracking", "Experienced Drivers"],
      amenities: ["Comfortable seating", "AC buses", "Emergency contact support"]
    }
  }
];


const categories = [
  "All Facilities",
  "Academic",
  "Technology",
  "Support",
  "Recreation",
  "Events",
  "Healthcare",
];

const Facilities = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Facilities");
  const [search, setSearch] = useState("");

  const filteredFacilities = facilitiesData.filter((facility) => {
    const matchCategory = selectedCategory === "All Facilities" || facility.category === selectedCategory;
    const searchLower = search.toLowerCase();
    const matchSearch =
      facility.title.toLowerCase().includes(searchLower) ||
      facility.description.toLowerCase().includes(searchLower) ||
      Object.values(facility.details)
        .flat()
        .join(" ")
        .toLowerCase()
        .includes(searchLower);
    return matchCategory && matchSearch;
  });

  return (
    <div className="facilities-page">
      <h1 className="page-heading">College Facilities</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search facilities..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-box"
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div
        className={`facility-cards ${
          filteredFacilities.length === 1 ? "single-card" : "scroll-view"
        }`}
      >
        {filteredFacilities.length > 0 ? (
          filteredFacilities.map((facility) => (
            <div className="facility-card" key={facility.id}>
              <img className="facility-image" src={facility.icon} alt={facility.title} />
              <div className="facility-info">
                <h3>{facility.title}</h3>
                <p>{facility.description}</p>
                <span className="category-tag">{facility.category}</span>
                <ul className="facility-details">
                  {facility.details &&
                    Object.entries(facility.details).map(([key, value]) => (
                      <li key={key}>
                        <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong>{" "}
                        {Array.isArray(value) ? value.join(", ") : value}
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No facilities found</p>
        )}
      </div>
    </div>
  );
};

export default Facilities;