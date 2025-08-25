import React, { useState } from "react";
import "./CampusGallery.css";

// Import Images
import building from "../assets/building.jpeg";
import library from "../assets/library.jpeg";
import sports from "../assets/sports.jpeg";
import garden from "../assets/garden.jpeg";
import hostel from "../assets/hostel.jpeg";
import canteen from "../assets/canteen.jpeg";
import parking from "../assets/parking.jpeg";
import auditorium from "../assets/auditorium.jpeg";

import classroom1 from "../assets/classroom1.jpeg";
import classroom2 from "../assets/classroom2.jpeg";
import classroom3 from "../assets/classroom3.jpeg";
import classroom4 from "../assets/classroom4.jpeg";

import lab from "../assets/lab.jpeg";
import computer from "../assets/computer.jpeg";
import gym from "../assets/gym.jpeg";

import event1 from "../assets/event1.jpeg";
import event2 from "../assets/event2.jpeg";
import event3 from "../assets/event3.jpeg";
import event4 from "../assets/event4.jpeg";

const CampusGallery = () => {
  const [activeTab, setActiveTab] = useState("campus");

  // Main Campus Data
  const campusData = [
    { icon: building, title: "Main Building" },
    { icon: library, title: "Library Complex" },
    { icon: sports, title: "Sports Complex" },
    { icon: garden, title: "Campus Garden" },
    { icon: hostel, title: "Hostel Area" },
    { icon: canteen, title: "Canteen" },
    { icon: parking, title: "Parking Area" },
    { icon: auditorium, title: "Auditorium" },
  ];

  // Classrooms
  const classroomData = [
    { icon: classroom1, title: "Classroom 1" },
    { icon: classroom2, title: "Classroom 2" },
    { icon: classroom3, title: "Classroom 3" },
    { icon: classroom4, title: "Classroom 4" },
  ];

  // Facilities
  const facilitiesData = [
    { icon: lab, title: "Science Lab" },
    { icon: computer, title: "Computer Lab" },
    { icon: library, title: "Library" },
    { icon: gym, title: "Gym" },
  ];

  // Events
  const eventsData = [
    { icon: event1, title: "Annual Function" },
    { icon: event2, title: "Sports Day" },
    { icon: event3, title: "Cultural Fest" },
    { icon: event4, title: "Convocation" },
  ];

  // Videos Placeholder
  const videosData = [
    { icon: "https://via.placeholder.com/200x120?text=Video+1", title: "Campus Tour Video" },
    { icon: "https://via.placeholder.com/200x120?text=Video+2", title: "Annual Function Highlights" },
  ];

  // Virtual Tour Placeholder
  const virtualData = [
    { icon: "https://via.placeholder.com/200x120?text=360+View", title: "Virtual 360° Campus Tour" },
  ];

  // Upload Placeholder
  const uploadData = [
    { icon: "https://via.placeholder.com/200x120?text=User+Upload+1", title: "Student Upload 1" },
    { icon: "https://via.placeholder.com/200x120?text=User+Upload+2", title: "Student Upload 2" },
  ];

  // Render Grid
  const renderScrollableGrid = (data) => (
    <div className="scroll-container">
      {data.map((item, index) => (
        <div className="scroll-card" key={index}>
          <img src={item.icon} alt={item.title} />
          <p className="scroll-title">{item.title}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div className="gallery-container">
      <h1 className="gallery-title">Campus Gallery</h1>
      <p className="gallery-subtitle">
        Explore our beautiful campus, classrooms, and memorable events
      </p>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "campus" ? "active" : ""}
          onClick={() => setActiveTab("campus")}
        >
          🏫 Campus
        </button>
        <button
          className={activeTab === "classrooms" ? "active" : ""}
          onClick={() => setActiveTab("classrooms")}
        >
          📚 Classrooms
        </button>
        <button
          className={activeTab === "facilities" ? "active" : ""}
          onClick={() => setActiveTab("facilities")}
        >
          🏢 Facilities
        </button>
        <button
          className={activeTab === "events" ? "active" : ""}
          onClick={() => setActiveTab("events")}
        >
          🎉 Events
        </button>
        <button
          className={activeTab === "videos" ? "active" : ""}
          onClick={() => setActiveTab("videos")}
        >
          📹 Videos
        </button>
        <button
          className={activeTab === "virtual" ? "active" : ""}
          onClick={() => setActiveTab("virtual")}
        >
          🌐 Virtual Tour
        </button>
        <button
          className={activeTab === "upload" ? "active" : ""}
          onClick={() => setActiveTab("upload")}
        >
          📤 Upload
        </button>
      </div>

      {/* Section Title */}
      <h2 className="section-title">
        {activeTab === "campus"
          ? "Campus Views"
          : activeTab === "classrooms"
          ? "Classroom Views"
          : activeTab === "facilities"
          ? "Facilities"
          : activeTab === "events"
          ? "Events"
          : activeTab === "videos"
          ? "Videos"
          : activeTab === "virtual"
          ? "Virtual Tour"
          : "Uploads"}
      </h2>

      {/* Render Data Based on Tab */}
      {activeTab === "campus" && renderScrollableGrid(campusData)}
      {activeTab === "classrooms" && renderScrollableGrid(classroomData)}
      {activeTab === "facilities" && renderScrollableGrid(facilitiesData)}
      {activeTab === "events" && renderScrollableGrid(eventsData)}
      {activeTab === "videos" && renderScrollableGrid(videosData)}
      {activeTab === "virtual" && renderScrollableGrid(virtualData)}
      {activeTab === "upload" && renderScrollableGrid(uploadData)}
    </div>
  );
};

export default CampusGallery;
