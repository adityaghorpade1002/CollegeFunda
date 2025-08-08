import React from "react";
import "./Faculty.css";

// Import images from assets
import michael from "../assets/michael.jpeg";
import sarah from "../assets/sarah.jpeg";
import robert from "../assets/robert.jpeg";
import emily from "../assets/emily.jpeg";
import david from "../assets/david.jpeg";

const facultyData = [
  {
    name: "Dr. Michael Chen",
    title: "Professor of Computer Science",
    description:
      "Ph.D. in Computer Science from MIT. Specializes in Machine Learning and Artificial Intelligence with 15+ years of research experience.",
    email: "m.chen@springfield.edu",
    phone: "(555) 123-4567",
    room: "Room 301, CS Building",
    image: michael,
  },
  {
    name: "Dr. Sarah Johnson",
    title: "Associate Professor of Mathematics",
    description:
      "Ph.D. in Applied Mathematics from Stanford. Expert in Statistical Analysis and Mathematical Modeling with numerous published papers.",
    email: "s.johnson@springfield.edu",
    phone: "(555) 234-5678",
    room: "Room 205, Math Building",
    image: sarah,
  },
  {
    name: "Dr. Robert Williams",
    title: "Professor of Physics",
    description:
      "Ph.D. in Theoretical Physics from Harvard. Leading researcher in Quantum Mechanics and Particle Physics with 20+ years experience.",
    email: "r.williams@springfield.edu",
    phone: "(555) 345-6789",
    room: "Room 401, Physics Lab",
    image: robert,
  },
  {
    name: "Dr. Emily Davis",
    title: "Professor of English",
    description:
      "Ph.D. in English Literature from Yale. Specializes in modern poetry and literary theory with multiple acclaimed publications.",
    email: "e.davis@springfield.edu",
    phone: "(555) 456-7890",
    room: "Room 102, English Dept",
    image: emily,
  },
  {
    name: "Dr. David Brown",
    title: "Professor of Chemistry",
    description:
      "Ph.D. in Organic Chemistry from Oxford. Focuses on biochemical applications with extensive research in drug discovery.",
    email: "d.brown@springfield.edu",
    phone: "(555) 567-8901",
    room: "Room 210, Chemistry Lab",
    image: david,
  },
];

const Faculty = () => {
  return (
    <div className="faculty-container">
      <h2 className="faculty-title">Our Distinguished Faculty</h2>
      <p className="faculty-subtitle">
        Meet our dedicated educators who bring expertise, passion, and innovation to every classroom
      </p>

      <div className="faculty-scroll">
        {facultyData.map((faculty, index) => (
          <div className="faculty-card" key={index}>
            <div className="faculty-image">
              <img src={faculty.image} alt={faculty.name} />
            </div>
            <h3 className="faculty-name">{faculty.name}</h3>
            <p className="faculty-role">{faculty.title}</p>
            <p className="faculty-description">{faculty.description}</p>
            <p className="faculty-contact">
              📧 {faculty.email} <br />
              📞 {faculty.phone} <br />
              📍 {faculty.room}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faculty;
