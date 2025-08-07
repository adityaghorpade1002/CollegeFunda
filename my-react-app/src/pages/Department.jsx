import React, { useState } from "react";
import "./Department.css";

const departmentData = [
  {
    name: "Computer Science",
    head: "Dr. Revati Ghorpade",
    designation: "Professor & Head",
    contact: "+91 98765 43210",
    courses: ["B.Tech", "M.Tech", "Ph.D"],
  },
  {
    name: "Electronics & Communication",
    head: "Dr. Sneha Patil",
    designation: "Associate Professor & Head",
    contact: "+91 87654 32109",
    courses: ["B.Tech", "M.Tech"],
  },
  {
    name: "Mechanical Engineering",
    head: "Dr. Aditya Kulkarni",
    designation: "Professor & Head",
    contact: "+91 76543 21098",
    courses: ["B.Tech", "M.Tech"],
  },
  {
    name: "Management Studies",
    head: "Dr. Gayatri Joshi",
    designation: "Dean & Head",
    contact: "+91 65432 10987",
    courses: ["MBA"],
  },
];

export default function Department() {
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [search, setSearch] = useState("");

  const courses = ["All", "B.Tech", "M.Tech", "MBA", "Ph.D"];

  const filteredDepartments = departmentData.filter((dept) => {
    const matchesCourse =
      selectedCourse === "All" || dept.courses.includes(selectedCourse);
    const matchesSearch = dept.name.toLowerCase().includes(search.toLowerCase());
    return matchesCourse && matchesSearch;
  });

  return (
    <div className="department-container">
      <h2 className="title">Departments</h2>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="filter-select"
        >
          {courses.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
      </div>

      <div className="admission-table-container">
        <table className="admission-table">
          <thead>
            <tr>
              <th>Department</th>
              <th>Head of Department</th>
              <th>Designation</th>
              <th>Contact</th>
              <th>Courses Offered</th>
            </tr>
          </thead>
          <tbody>
            {filteredDepartments.map((dept) => (
              <tr key={dept.name}>
                <td>{dept.name}</td>
                <td>{dept.head}</td>
                <td>{dept.designation}</td>
                <td>{dept.contact}</td>
                <td>{dept.courses.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
