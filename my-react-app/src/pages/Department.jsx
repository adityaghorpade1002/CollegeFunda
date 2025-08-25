import React, { useState } from "react";
import "./Department.css";

// Sample Department Data
const departments = [
  {
    id: 1,
    name: "Artificial Intelligence & Data Science",
    head: "Dr. Sarah Mitchell",
    contact: "+1 555-0123",
    email: "s.mitchell@techuniversity.edu",
    students: 450,
    faculty: 18,
    courses: ["B.Tech", "M.Tech", "Ph.D"],
    established: 2018,
    description: "Leading research in AI, machine learning, and big data analytics with state-of-the-art labs and industry partnerships.",
    specializations: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision"],
    achievements: ["Top 10 AI Research Department", "Industry Collaboration Awards", "Patent Filing Excellence"],
  },
  {
    id: 2,
    name: "Cybersecurity & Information Systems",
    head: "Dr. Marcus Johnson",
    contact: "+1 555-0234",
    email: "m.johnson@techuniversity.edu",
    students: 320,
    faculty: 14,
    courses: ["B.Tech", "M.Tech", "Certificate"],
    established: 2015,
    description: "Comprehensive cybersecurity education with hands-on experience in ethical hacking, network security, and digital forensics.",
    specializations: ["Network Security", "Ethical Hacking", "Digital Forensics", "Blockchain Security"],
    achievements: ["NSA Academic Excellence", "Capture The Flag Champions", "Industry Security Partnerships"],
  },
  {
    id: 3,
    name: "Robotics & Automation Engineering",
    head: "Dr. Elena Rodriguez",
    contact: "+1 555-0345",
    email: "e.rodriguez@techuniversity.edu",
    students: 280,
    faculty: 12,
    courses: ["B.Tech", "M.Tech"],
    established: 2020,
    description: "Cutting-edge robotics program focusing on autonomous systems, industrial automation, and human-robot interaction.",
    specializations: ["Industrial Robotics", "Autonomous Vehicles", "Medical Robotics", "Drone Technology"],
    achievements: ["Robotics Competition Winners", "Innovation Lab Excellence", "Industry 4.0 Leadership"],
  },
  {
    id: 4,
    name: "Sustainable Energy Engineering",
    head: "Dr. James Chen",
    contact: "+1 555-0456",
    email: "j.chen@techuniversity.edu",
    students: 200,
    faculty: 10,
    courses: ["B.Tech", "M.Tech", "Ph.D"],
    established: 2019,
    description: "Pioneering sustainable energy solutions with focus on renewable energy systems and environmental technology.",
    specializations: ["Solar Energy", "Wind Power", "Energy Storage", "Smart Grid Technology"],
    achievements: ["Green Energy Research Excellence", "Sustainability Awards", "Clean Tech Innovation"],
  },
  {
    id: 5,
    name: "Digital Business & Innovation",
    head: "Dr. Lisa Thompson",
    contact: "+1 555-0678",
    email: "l.thompson@techuniversity.edu",
    students: 350,
    faculty: 16,
    courses: ["MBA", "Executive MBA", "Certificate"],
    established: 2017,
    description: "Modern business education focusing on digital transformation, entrepreneurship, and innovation management.",
    specializations: ["Digital Marketing", "E-commerce", "Fintech", "Startup Management"],
    achievements: ["Business Innovation Excellence", "Startup Incubator Success", "Industry Partnership Awards"],
  },
];

export default function Department() {
  const [search, setSearch] = useState("");
  const [selectedDept, setSelectedDept] = useState(null);

  const filtered = departments.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.head.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dept-container">
      <header className="dept-header">
        <h1>Academic Departments</h1>
        <p>Explore our diverse range of cutting-edge programs</p>
        <input
          type="text"
          placeholder="Search departments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </header>

      <div className="dept-grid">
        {filtered.map((dept) => (
          <div className="dept-card" key={dept.id}>
            <div className="dept-card-header">
              <h3>{dept.name}</h3>
              <span>Est. {dept.established}</span>
            </div>
            <p className="dept-head">
              <strong>Head:</strong> {dept.head}
            </p>
            <p className="dept-stats">
              <span>👨‍🎓 {dept.students} Students</span>
              <span>👩‍🏫 {dept.faculty} Faculty</span>
            </p>
            <div className="courses-list">
              {dept.courses.map((c, i) => (
                <span key={i} className="course-tag">
                  {c}
                </span>
              ))}
            </div>
            <button onClick={() => setSelectedDept(dept)} className="view-btn">
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedDept && (
        <div className="modal-overlay" onClick={() => setSelectedDept(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedDept(null)}>
              ×
            </button>
            <h2>{selectedDept.name}</h2>
            <p><strong>Head:</strong> {selectedDept.head}</p>
            <p><strong>Contact:</strong> {selectedDept.contact} | <a href={`mailto:${selectedDept.email}`}>{selectedDept.email}</a></p>
            <p>{selectedDept.description}</p>
            <div className="modal-info">
              <h4>Programs Offered:</h4>
              <div className="modal-courses">
                {selectedDept.courses.map((c, i) => (
                  <span key={i} className="course-tag">{c}</span>
                ))}
              </div>
              <h4>Specializations:</h4>
              <div className="modal-specs">
                {selectedDept.specializations.map((s, i) => (
                  <span key={i} className="course-tag">{s}</span>
                ))}
              </div>
              <h4>Achievements:</h4>
              <ul>
                {selectedDept.achievements.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
