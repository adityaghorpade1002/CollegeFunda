import React, { useState } from "react";
import "./Faculty.css";

// Faculty Data (could be fetched via API later)
// Faculty Data (could be fetched via API later)
const facultyData = [
  {
    id: 1,
    name: "Dr. Alexandra Martinez",
    title: "Professor of Data Science",
    department: "Computer Science",
    description:
      "Ph.D. in Data Science from Carnegie Mellon. Leading expert in Big Data Analytics and Machine Learning with 12+ years of industry experience at Google and Microsoft.",
    email: "a.martinez@techuniversity.edu",
    phone: "(555) 101-2345",
    room: "Room 405, Innovation Center",
    specializations: ["Machine Learning", "Big Data", "AI Ethics"],
    experience: "12 years",
    education: "Ph.D. Carnegie Mellon University",
    researchInterests: "Ethical AI, Predictive Analytics, Neural Networks",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 2,
    name: "Dr. James Thompson",
    title: "Associate Professor of Cybersecurity",
    department: "Information Technology",
    description:
      "Ph.D. in Cybersecurity from MIT. Former NSA consultant specializing in network security and cryptography with extensive government and private sector experience.",
    email: "j.thompson@techuniversity.edu",
    phone: "(555) 202-3456",
    room: "Room 302, Security Lab",
    specializations: ["Network Security", "Cryptography", "Ethical Hacking"],
    experience: "15 years",
    education: "Ph.D. Massachusetts Institute of Technology",
    researchInterests: "Blockchain Security, Quantum Cryptography, IoT Security",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 3,
    name: "Dr. Sophia Chen",
    title: "Assistant Professor of Robotics",
    department: "Mechanical Engineering",
    description:
      "Expert in autonomous robotics and embedded systems, with several research publications on industrial automation and human-robot interaction.",
    email: "s.chen@techuniversity.edu",
    phone: "(555) 303-4567",
    room: "Room 210, Robotics Lab",
    specializations: ["Autonomous Systems", "Embedded Systems", "AI in Robotics"],
    experience: "8 years",
    education: "Ph.D. Stanford University",
    researchInterests: "Swarm Robotics, Human-Robot Collaboration, AI-driven Automation",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 4,
    name: "Dr. Michael Patel",
    title: "Senior Lecturer in Cloud Computing",
    department: "Information Systems",
    description:
      "Industry specialist in cloud architecture and DevOps with experience at AWS and IBM Cloud. Actively consulting startups on scalable system design.",
    email: "m.patel@techuniversity.edu",
    phone: "(555) 404-5678",
    room: "Room 510, Cloud Research Center",
    specializations: ["Cloud Computing", "DevOps", "Microservices"],
    experience: "10 years",
    education: "Ph.D. University of California, Berkeley",
    researchInterests: "Cloud Security, Edge Computing, Serverless Architectures",
    image:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 5,
    name: "Dr. Emily Rodriguez",
    title: "Professor of Artificial Intelligence",
    department: "Computer Engineering",
    description:
      "Renowned researcher in AI with multiple international publications. Currently leading funded projects on natural language processing and healthcare AI.",
    email: "e.rodriguez@techuniversity.edu",
    phone: "(555) 505-6789",
    room: "Room 608, AI Research Hub",
    specializations: ["NLP", "Computer Vision", "Healthcare AI"],
    experience: "14 years",
    education: "Ph.D. University of Oxford",
    researchInterests: "Conversational AI, Deep Learning, AI in Healthcare",
    image:
      "https://images.unsplash.com/photo-1544725176-7c40e5a2c9f9?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 6,
    name: "Dr. Rajesh Kumar",
    title: "Associate Professor of Software Engineering",
    department: "Computer Science",
    description:
      "Specializes in agile development, software architecture, and design patterns. Mentor to multiple student startups.",
    email: "r.kumar@techuniversity.edu",
    phone: "(555) 606-7890",
    room: "Room 305, Innovation Wing",
    specializations: ["Agile", "System Design", "Software Testing"],
    experience: "11 years",
    education: "Ph.D. IIT Bombay",
    researchInterests: "Agile Methodologies, Software Scalability, Test Automation",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: 7,
    name: "Dr. Olivia Wright",
    title: "Assistant Professor of Bioinformatics",
    department: "Biotechnology",
    description:
      "Bridges biology and technology, focusing on computational genomics and personalized medicine.",
    email: "o.wright@techuniversity.edu",
    phone: "(555) 707-8901",
    room: "Room 220, Bioinformatics Center",
    specializations: ["Genomics", "Computational Biology", "Data Analysis"],
    experience: "7 years",
    education: "Ph.D. Harvard University",
    researchInterests: "DNA Sequencing, AI in Biology, Personalized Medicine",
    image:
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&h=400&fit=crop&crop=face",
  }
];


/** Faculty Card Component */
const FacultyCard = ({ faculty, onViewDetails }) => (
  <div className="faculty-card">
    <div className="faculty-image">
      <img
        src={faculty.image}
        alt={`Portrait of ${faculty.name}`}
        onError={(e) => {
          e.target.src =
            "https://via.placeholder.com/400x400?text=No+Image"; // fallback
        }}
      />
      <div className="faculty-overlay">
        <button
          className="view-details-btn"
          onClick={() => onViewDetails(faculty)}
        >
          View Details
        </button>
      </div>
    </div>
    <div className="faculty-info">
      <h3 className="faculty-name">{faculty.name}</h3>
      <p className="faculty-role">{faculty.title}</p>
      <p className="faculty-department">{faculty.department}</p>
      <div className="faculty-specializations">
        {faculty.specializations.slice(0, 2).map((spec, index) => (
          <span key={index} className="specialization-tag">
            {spec}
          </span>
        ))}
      </div>
      <div className="faculty-contact-preview">
        <span>📧 {faculty.email}</span>
        <span>📍 {faculty.room}</span>
      </div>
    </div>
  </div>
);

/** Faculty Modal Component */
const FacultyModal = ({ faculty, onClose }) => (
  <div className="modal-overlay" role="dialog" aria-modal="true">
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <div className="modal-header">
        <img
          src={faculty.image}
          alt={`Portrait of ${faculty.name}`}
          className="modal-image"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/400x400?text=No+Image";
          }}
        />
        <div className="modal-basic-info">
          <h2>{faculty.name}</h2>
          <p className="modal-title">{faculty.title}</p>
          <p className="modal-department">{faculty.department}</p>
        </div>
      </div>

      <div className="modal-body">
        <div className="modal-section">
          <h3>About</h3>
          <p>{faculty.description}</p>
        </div>

        <div className="modal-section">
          <h3>Education & Experience</h3>
          <p>
            <strong>Education:</strong> {faculty.education}
          </p>
          <p>
            <strong>Experience:</strong> {faculty.experience}
          </p>
        </div>

        <div className="modal-section">
          <h3>Specializations</h3>
          <div className="modal-specializations">
            {faculty.specializations.map((spec, index) => (
              <span key={index} className="modal-spec-tag">
                {spec}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-section">
          <h3>Research Interests</h3>
          <p>{faculty.researchInterests}</p>
        </div>

        <div className="modal-section">
          <h3>Contact Information</h3>
          <div className="modal-contact">
            <p>
              📧 <a href={`mailto:${faculty.email}`}>{faculty.email}</a>
            </p>
            <p>
              📞 <a href={`tel:${faculty.phone}`}>{faculty.phone}</a>
            </p>
            <p>📍 {faculty.room}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/** Filter Dropdown Component */
const FilterDropdown = ({ departments, value, onChange }) => (
  <div className="faculty-filters">
    <label htmlFor="department-filter">Filter by Department:</label>
    <select
      id="department-filter"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {departments.map((dept) => (
        <option key={dept} value={dept}>
          {dept === "all" ? "All Departments" : dept}
        </option>
      ))}
    </select>
  </div>
);

/** Main Faculty Component */
const Faculty = () => {
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [filterDepartment, setFilterDepartment] = useState("all");

  const departments = ["all", ...new Set(facultyData.map((f) => f.department))];

  const filteredFaculty =
    filterDepartment === "all"
      ? facultyData
      : facultyData.filter((f) => f.department === filterDepartment);

  return (
    <div className="faculty-container">
      {/* Header */}
      <div className="faculty-header">
        <h1 className="faculty-title">Our Distinguished Faculty</h1>
        <p className="faculty-subtitle">
          Meet our world-class educators and researchers who are shaping the
          future of technology and innovation
        </p>
      </div>

      {/* Filter */}
      <FilterDropdown
        departments={departments}
        value={filterDepartment}
        onChange={setFilterDepartment}
      />

      {/* Faculty Grid */}
      <div className="faculty-scroll">
        <div className="faculty-grid">
          {filteredFaculty.map((faculty) => (
            <FacultyCard
              key={faculty.id}
              faculty={faculty}
              onViewDetails={setSelectedFaculty}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedFaculty && (
        <FacultyModal
          faculty={selectedFaculty}
          onClose={() => setSelectedFaculty(null)}
        />
      )}
    </div>
  );
};

export default Faculty;
