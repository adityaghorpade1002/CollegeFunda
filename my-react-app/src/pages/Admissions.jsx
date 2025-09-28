import React, { useState, useEffect, useMemo } from "react";
import "./Admissions.css";
import { fetchAllAdmissionStepsByCollege, fetchAllEligibilityByCollege } from "../api/CollegeCourse";

// The component now accepts 'collegeId'
export default function Admissions({ collegeId }) {
  // State for all data, loading, and errors
  const [allSteps, setAllSteps] = useState([]);
  const [allCriteria, setAllCriteria] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State to manage the selected course
  const [selectedCourseId, setSelectedCourseId] = useState('');

  useEffect(() => {
    if (!collegeId) {
      setLoading(false);
      return;
    }
    const loadAdmissionData = async () => {
      try {
        setLoading(true);
        const [stepsData, criteriaData] = await Promise.all([
          fetchAllAdmissionStepsByCollege(collegeId),
          fetchAllEligibilityByCollege(collegeId)
        ]);
        setAllSteps(stepsData);
        setAllCriteria(criteriaData);
        // Set the first available course as the default selection
        if (criteriaData.length > 0) {
          setSelectedCourseId(criteriaData[0].ccid);
        }
      } catch (err) {
        setError("Failed to load admission information.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadAdmissionData();
  }, [collegeId]);

  // useMemo to efficiently derive data for display
  const { availableCourses, stepsForSelectedCourse, criteriaForSelectedCourse } = useMemo(() => {
    if (allCriteria.length === 0) return { availableCourses: [], stepsForSelectedCourse: [], criteriaForSelectedCourse: [] };

    // Create a unique list of courses for the dropdown
    const coursesMap = new Map();
    allCriteria.forEach(c => {
      if (c.college_course) {
        coursesMap.set(c.ccid, c.college_course);
      }
    });
    const courses = Array.from(coursesMap.values());

    // Filter the steps and criteria based on the selected course
      const steps = allSteps.filter(step => Number(step.ccid) === Number(selectedCourseId));
      const criteria = allCriteria.filter(c => Number(c.ccid) === Number(selectedCourseId));


    return { availableCourses: courses, stepsForSelectedCourse: steps, criteriaForSelectedCourse: criteria };
  }, [selectedCourseId, allSteps, allCriteria]);


  if (loading) return <p className="admission-status">Loading admission details...</p>;
  if (error) return <p className="admission-status error">{error}</p>;

  return (
    <div className="admission-container">
      <header className="admission-header">
        <h1><b>Admission Information</b></h1>
        <p>Select a course to view its specific admission process and eligibility criteria.</p>
      </header>
      
      {/* Course Selection Dropdown */}
      {availableCourses.length > 0 && (
         <section className="admission-section">
            <h2>Select a Course</h2>
            <select 
              className="course-selector"
              value={selectedCourseId} 
              onChange={e => setSelectedCourseId(Number(e.target.value))}
            >
              {availableCourses.map(course => (
                 <option key={course.ccid} value={course.ccid}>
                   {course.course.course_name} {course.specialization ? `(${course.specialization})` : ''}
                 </option>
              ))}
            </select>
         </section>
      )}

      {/* Dynamic Admission Steps */}
      <section className="admission-section">
        <h2>Admission Process</h2>
        {stepsForSelectedCourse.length > 0 ? (
          <ol className="admission-steps">
            {stepsForSelectedCourse.map((step) => (
              <li key={step.step_id}>
                <strong>{step.title}:</strong> {step.description}
              </li>
            ))}
          </ol>
        ) : (
          <p>Admission process details not available for this selection.</p>
        )}
      </section>

      {/* Dynamic Eligibility Criteria */}
      <section className="admission-section">
        <h2>Eligibility Criteria</h2>
        {criteriaForSelectedCourse.length > 0 ? (
          <ul className="eligibility-list">
            {criteriaForSelectedCourse.map((criterion) => (
              <li key={criterion.eligibility_id}>{criterion.value}</li>
            ))}
          </ul>
        ) : (
          <p>Eligibility criteria not available for this selection.</p>
        )}
      </section>

      {/* Documents Required */}
      <section className="admission-section">
        <h2>Documents Required</h2>
        <div className="documents-grid">
          <span>📄 Application Form Printout</span>
          <span>🆔 Identity Proof (Aadhar / Passport)</span>
          <span>📚 Mark Sheets (10th, 12th, Graduation)</span>
          <span>🖼 Passport-size Photographs</span>
          <span>🏠 Address Proof</span>
          <span>🧾 Caste/Category Certificate (if applicable)</span>
        </div>
      </section>

    
    </div>
  );
}