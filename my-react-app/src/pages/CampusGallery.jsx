import React, { useState } from "react";
import "./CampusGallery.css";



import building from '../assets/building.jpeg';
import library from '../assets/library.jpeg';
import sports from '../assets/sports.jpeg';
import garden from '../assets/garden.jpeg';
import hostel from '../assets/hostel.jpeg';
import canteen from '../assets/canteen.jpeg';
import parking from '../assets/parking.jpeg';
import auditorium from '../assets/auditorium.jpeg';

import classroom1 from '../assets/classroom1.jpeg';
import classroom2 from '../assets/classroom2.jpeg';
import classroom3 from '../assets/classroom3.jpeg';
import classroom4 from '../assets/classroom4.jpeg';

import lab from '../assets/lab.jpeg';
import computer from '../assets/computer.jpeg';
import gym from '../assets/gym.jpeg';

import event1 from '../assets/event1.jpeg';
import event2 from '../assets/event2.jpeg';
import event3 from '../assets/event3.jpeg';
import event4 from '../assets/event4.jpeg';




const CampusGallery = () => {
  const [activeTab, setActiveTab] = useState("campus");
  const [filter, setFilter] = useState("all");

  const campusData = [
  { icon: building, title: "Main Building", category: "building" },
  { icon: library, title: "Library Complex", category: "library" },
  { icon: sports, title: "Sports Complex", category: "sports" },
  { icon: garden, title: "Campus Garden", category: "garden" },
  { icon: hostel, title: "Hostel Area", category: "hostel" },
  { icon: canteen, title: "Canteen", category: "facility" },
  { icon: parking, title: "Parking Area", category: "facility" },
  { icon: auditorium, title: "Auditorium", category: "facility" },
  { icon: classroom1, title: "Classroom 1" },
  { icon: classroom2, title: "Classroom 2" },
  { icon: classroom3, title: "Classroom 3" },
  { icon: classroom4, title: "Classroom 4" },
  { icon: lab, title: "Science Lab" },
  { icon: computer, title: "Computer Lab" },
  { icon: library, title: "Library" },
  { icon: gym, title: "Gym" },
  { icon: event1, title: "Annual Function" },
  { icon: event2, title: "Sports Day" },
  { icon: event3, title: "Cultural Fest" },
  { icon: event4, title: "Convocation" }
];


 const classroomData = [
  { icon: classroom1, title: "Classroom 1" },
  { icon: classroom2, title: "Classroom 2" },
  { icon: classroom3, title: "Classroom 3" },
  { icon: classroom4, title: "Classroom 4" }
];

const facilitiesData = [
  { icon: lab, title: "Science Lab" },
  { icon: computer, title: "Computer Lab" },
  { icon: library, title: "Library" },
  { icon: gym, title: "Gym" }
];

const eventsData = [
  { icon: event1, title: "Annual Function" },
  { icon: event2, title: "Sports Day" },
  { icon: event3, title: "Cultural Fest" },
  { icon: event4, title: "Convocation" }
];



  const filteredCampusData =
    filter === "all" ? campusData : campusData.filter((item) => item.category === filter);

  const renderCampus = () => (
    <>
      {filter === "all" ? (
        <div className="scroll-container">
          {campusData.map((item, index) => (
            <div className="scroll-card" key={index}>
              <img src={item.icon} alt={item.title} />
              <p className="scroll-title">{item.title}</p>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="filter-buttons">
            <button onClick={() => setFilter("all")} className={filter === "all" ? "active" : ""}>
              All
            </button>
            <button
              onClick={() => setFilter("building")}
              className={filter === "building" ? "active" : ""}
            >
              Building
            </button>
            <button
              onClick={() => setFilter("library")}
              className={filter === "library" ? "active" : ""}
            >
              Library
            </button>
            <button
              onClick={() => setFilter("sports")}
              className={filter === "sports" ? "active" : ""}
            >
              Sports
            </button>
            <button
              onClick={() => setFilter("garden")}
              className={filter === "garden" ? "active" : ""}
            >
              Garden
            </button>
            <button
              onClick={() => setFilter("hostel")}
              className={filter === "hostel" ? "active" : ""}
            >
              Hostel
            </button>
          </div>
          <div className="cards-container">
            {filteredCampusData.map((item, index) => (
              <div className="card" key={index}>
                <img src={item.icon} alt={item.title} className="card-img" />
                <div className="card-content">
                  <h3>{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );

  const renderCenterGrid = (data) => (
    <div className="scroll-container center">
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

      <div className="tabs">
        <button
          className={activeTab === "campus" ? "active" : ""}
          onClick={() => {
            setActiveTab("campus");
            setFilter("all");
          }}
        >
          🏫 Campus
        </button>
        <button className={activeTab === "classrooms" ? "active" : ""} onClick={() => setActiveTab("classrooms")}>
          📚 Classrooms
        </button>
        <button className={activeTab === "facilities" ? "active" : ""} onClick={() => setActiveTab("facilities")}>
          🏢 Facilities
        </button>
        <button className={activeTab === "events" ? "active" : ""} onClick={() => setActiveTab("events")}>
          🎉 Events
        </button>
        <button className={activeTab === "videos" ? "active" : ""} onClick={() => setActiveTab("videos")}>
          📹 Videos
        </button>
        <button className={activeTab === "virtual" ? "active" : ""} onClick={() => setActiveTab("virtual")}>
          🌐 Virtual Tour
        </button>
        <button className={activeTab === "upload" ? "active" : ""} onClick={() => setActiveTab("upload")}>
          📤 Upload
        </button>
      </div>

      <h2 className="section-title">
        {activeTab === "campus" ? "Campus Views" :
         activeTab === "classrooms" ? "Classroom Views" :
         activeTab === "facilities" ? "Facilities" :
         activeTab === "events" ? "Events" :
         activeTab === "videos" ? "Videos" :
         activeTab === "virtual" ? "Virtual Tour" : "Uploads"}
      </h2>

      {activeTab === "campus" && renderCampus()}
      {activeTab === "classrooms" && renderCenterGrid(classroomData)}
      {activeTab === "facilities" && renderCenterGrid(facilitiesData)}
      {activeTab === "events" && renderCenterGrid(eventsData)}
      
    </div>
  );
};

export default CampusGallery;
