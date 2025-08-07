import React, { useState } from "react";
import "./CampusGallery.css";

const CampusGallery = () => {
  const [activeTab, setActiveTab] = useState("campus");
  const [filter, setFilter] = useState("all");

  const campusData = [
    { icon: "/images/building.jpeg", title: "Main Building", category: "building" },
    { icon: "/images/library.jpeg", title: "Library Complex", category: "library" },
    { icon: "/images/sports.jpeg", title: "Sports Complex", category: "sports" },
    { icon: "/images/garden.jpeg", title: "Campus Garden", category: "garden" },
    { icon: "/images/hostel.jpeg", title: "Hostel Area", category: "hostel" },
    { icon: "/images/canteen.jpeg", title: "Canteen", category: "facility" },
    { icon: "/images/parking.jpeg", title: "Parking Area", category: "facility" },
    { icon: "/images/auditorium.jpeg", title: "Auditorium", category: "facility" },
      { icon: "/images/classroom1.jpeg", title: "Classroom 1" },
    { icon: "/images/classroom2.jpeg", title: "Classroom 2" },
    { icon: "/images/classroom3.jpeg", title: "Classroom 3" },
    { icon: "/images/classroom4.jpeg", title: "Classroom 4" },
     { icon: "/images/lab.jpeg", title: "Science Lab" },
    { icon: "/images/computer.jpeg", title: "Computer Lab" },
    { icon: "/images/library.jpeg", title: "Library" },
    { icon: "/images/gym.jpeg", title: "Gym" },
     { icon: "/images/event1.jpeg", title: "Annual Function" },
    { icon: "/images/event2.jpeg", title: "Sports Day" },
    { icon: "/images/event3.jpeg", title: "Cultural Fest" },
    { icon: "/images/event4.jpeg", title: "Convocation" }


  ];

  const classroomData = [
    { icon: "/images/classroom1.jpeg", title: "Classroom 1" },
    { icon: "/images/classroom2.jpeg", title: "Classroom 2" },
    { icon: "/images/classroom3.jpeg", title: "Classroom 3" },
    { icon: "/images/classroom4.jpeg", title: "Classroom 4" }
  ];

  const facilitiesData = [
    { icon: "/images/lab.jpeg", title: "Science Lab" },
    { icon: "/images/computer.jpeg", title: "Computer Lab" },
    { icon: "/images/library.jpeg", title: "Library" },
    { icon: "/images/gym.jpeg", title: "Gym" }
  ];

  const eventsData = [
    { icon: "/images/event1.jpeg", title: "Annual Function" },
    { icon: "/images/event2.jpeg", title: "Sports Day" },
    { icon: "/images/event3.jpeg", title: "Cultural Fest" },
    { icon: "/images/event4.jpeg", title: "Convocation" }
  ];

  const videosData = [
    { icon: "/images/video1.jpeg", title: "Campus Tour" },
    { icon: "/images/video2.jpeg", title: "Sports Highlights" },
    { icon: "/images/video3.jpeg", title: "Cultural Program" },
    { icon: "/images/video4.jpeg", title: "Convocation Highlights" }
  ];

  const virtualTourData = [
    { icon: "/images/vr1.jpeg", title: "Main Entrance VR" },
    { icon: "/images/vr2.jpeg", title: "Library VR" },
    { icon: "/images/vr3.jpeg", title: "Sports Complex VR" },
    { icon: "/images/vr4.jpeg", title: "Hostel VR" }
  ];

  const uploadData = [
    { icon: "/images/upload1.jpeg", title: "Uploaded 1" },
    { icon: "/images/upload2.jpeg", title: "Uploaded 2" },
    { icon: "/images/upload3.jpeg", title: "Uploaded 3" },
    { icon: "/images/upload4.jpeg", title: "Uploaded 4" }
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
      {activeTab === "videos" && renderCenterGrid(videosData)}
      {activeTab === "virtual" && renderCenterGrid(virtualTourData)}
      {activeTab === "upload" && renderCenterGrid(uploadData)}
    </div>
  );
};

export default CampusGallery;
