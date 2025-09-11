// src/components/CourseInfoModule.js
import React, { useEffect, useState } from "react";
import "./CourseInfoModule.css";
import { getProgram } from "../api/Programme";
import { fetchCoursesByProgramme, fetchCourseDetails } from "../api/CollegeCourse";


const CourseInfoModule = ({ collegeId }) => {
  const [streams, setStreams] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedStream, setSelectedStream] = useState(null);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Fetch all streams/programmes on mount
  useEffect(() => {
    const fetchStreams = async () => {
      try {
        const data = await getProgram();
        setStreams(data || []);
        console.log("✅ Streams loaded:", data);
      } catch (err) {
        console.error("❌ Error fetching streams:", err);
      }
    };
    fetchStreams();
  }, []);

  // ✅ Handle stream click → fetch programmes
  const handleStreamClick = async (stream) => {
    setSelectedStream(stream);
    setSelectedProgram(null);
    setCourses([]);
    try {
      const programsData = await fetchCoursesByProgramme(stream.pid);
      setPrograms(programsData || []);
      console.log("✅ Programs loaded for stream:", stream, programsData);
    } catch (err) {
      console.error("❌ Error fetching programs:", err);
    }
  };

  // ✅ Handle program click → fetch detailed courses
  const handleProgramClick = async (program) => {
    if (!collegeId) {
      console.warn("⚠️ No collegeId provided. Skipping course fetch.");
      return;
    }

    setSelectedProgram(program);
    setCourses([]);

    try {
      const programmeList = program.course_programme || [];
      if (programmeList.length === 0) {
        console.warn("⚠️ No course_programme found for program:", program);
        return;
      }

      // call backend for each crid
      const courseDetailsPromises = programmeList.map((cr) =>
        fetchCourseDetails(Number(collegeId), Number(cr.crid || cr.courseRelationId))
      );

      const courseDetails = await Promise.all(courseDetailsPromises);

      // flatten results
      const flattenedCourses = courseDetails.flatMap((c) => {
        if (!c) return [];
        if (Array.isArray(c)) return c;
        if (c.data) return c.data;
        return [c];
      });

      setCourses(flattenedCourses);
      console.log("✅ Courses loaded for program:", program, flattenedCourses);
    } catch (err) {
      console.error("❌ Error fetching courses:", err);
    }
  };

  // ✅ Filter courses by search term
  const filteredCourses = courses.filter((course) => {
    if (!searchTerm) return true;
    const lowerSearch = searchTerm.toLowerCase();
    return Object.values(course).some(
      (val) => val && val.toString().toLowerCase().includes(lowerSearch)
    );
  });

  return (
    <div className="course-module">
      <h1 className="title">Courses Information</h1>

      {/* Streams */}
      <div className="filter-section">
        <h3>Select Stream:</h3>
        <div className="filter-buttons">
          {streams.map((stream) => (
            <button
              key={stream.pid}
              className={
                selectedStream?.pid === stream.pid ? "active filter-btn" : "filter-btn"
              }
              onClick={() => handleStreamClick(stream)}
            >
              {stream.programme_name}
            </button>
          ))}
        </div>
      </div>

      {/* Programs */}
      {programs.length > 0 && (
        <div className="filter-section">
          <h3>Select Program:</h3>
          <div className="filter-buttons">
            {programs.map((program) => (
              <button
                key={program.pid || program.program_id}
                className={
                  selectedProgram?.pid === program.pid
                    ? "active filter-btn"
                    : "filter-btn"
                }
                onClick={() => handleProgramClick(collegeId , program.cr)}
              >
                {program.program_name || program.short_course_name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Search */}
      {courses.length > 0 && (
        <div className="filter-section">
          <input
            type="text"
            placeholder="Search by fee, eligibility, or dates..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      )}

      {/* Courses Table */}
      {filteredCourses.length > 0 && (
        <div className="table-wrapper">
          <table className="course-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Specialization</th>
                <th>Sub-Specialization</th>
                <th>Intake</th>
                <th>Duration</th>
                <th>Fees</th>
                <th>Eligibility</th>
                <th>Application Dates</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map((course, index) => (
                <tr key={index}>
                  <td>{course.course || course.course_name || "-"}</td>
                  <td>{course.specialization || course.specialization_name || "-"}</td>
                  <td>
                    {course.subSpecialization ||
                      course.sub_specialization_name ||
                      "-"}
                  </td>
                  <td>{course.intake || course.intake_capacity || "-"}</td>
                  <td>{course.duration || course.course_duration || "-"}</td>
                  <td>{course.fees || course.annual_fees || "-"}</td>
                  <td>{course.eligibility || course.eligibility_criteria || "-"}</td>
                  <td>
                    {course.application_start_date && course.application_end_date
                      ? `${course.application_start_date} - ${course.application_end_date}`
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CourseInfoModule;
