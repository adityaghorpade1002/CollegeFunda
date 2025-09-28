import React, { useState, useEffect } from 'react';
import './Faculty.css';
import { fetchDepartmentsWithFaculty, fetchCollegeMembers } from '../api/College.js'; 

const Faculty = ({ collegeId }) => {
  const [departments, setDepartments] = useState([]);
  const [collegeMembers, setCollegeMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // 👇 1. Add new state to control visibility of the second section
  const [showDepartments, setShowDepartments] = useState(false);

  useEffect(() => {
    // ... your data fetching logic remains exactly the same
    if (!collegeId) {
      setLoading(false);

      
      return;
    }
    const loadAllData = async () => {
      try {
        setLoading(true);
        const [memberData, departmentData] = await Promise.all([
          fetchCollegeMembers(collegeId),
          fetchDepartmentsWithFaculty(collegeId)
        ]);
        setCollegeMembers(memberData);
        setDepartments(departmentData);
      } catch (err) {
        setError("Failed to load faculty and member data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadAllData();
  }, [collegeId]);

  if (loading) return <p className="loading-message">Loading members and faculty...</p>;
  if (error) return <p className="error-message">{error}</p>;
  
  // A simple check to see if there are any departmental faculty to show
  const hasDepartmentalFaculty = departments.some(dept => dept.department_faculties.length > 0);

  return (
    <div className="faculty-page-container">
      
      {/* Section 1: College Members (Always visible) */}
      {collegeMembers.length > 0 && (
        <div className="management-section"> 
        <h2 className="management-title"><center>College Faculty</center></h2>
          <div className="faculty-scroll">
            {collegeMembers.map((member) => (
              <div className="faculty-card" key={member.id}>
                <div className="faculty-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3 className="faculty-name">{member.name}</h3>
                <p className="faculty-role">{member.designation}</p>
                <p className="faculty-description">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 👇 2. Add a "View More" button */}
      {/* This button only shows if there ARE departmental faculty AND they are currently hidden */}
      {hasDepartmentalFaculty && (
        <div className="view-more-container">
          <button 
            className="view-more-button" 
            onClick={() => setShowDepartments(prevState => !prevState)}
          >
            {showDepartments ? 'Hide Departmental Faculty' : 'View Departmental Faculty'}
          </button>
        </div>
      )}


      {/* 👇 3. Wrap Section 2 in a condition to only render when showDepartments is true */}
      {showDepartments && departments.map((department) => (
        department.department_faculties.length > 0 && (
          <div className="department-section" key={department.cdid}>
            <h2 className="department-title">{department.department_name}</h2>
            <div className="faculty-scroll">
              {department.department_faculties.map((facultyLink) => {
                const faculty = facultyLink.college_faculties;
                return (
                  <div className="faculty-card" key={faculty.cfid}>
                    <div className="faculty-image">
                      <img src={faculty.image} alt={faculty.name} />
                    </div>
                    <h3 className="faculty-name">{faculty.name}</h3>
                    <p className="faculty-role">{facultyLink.designation}</p>
                    <p className="faculty-specialist">Specialist in: {faculty.specialist}</p>
                    <p className="faculty-description">{faculty.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )
      ))}
    </div>
  );
};

export default Faculty;