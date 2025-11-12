// src/components/CourseInfoModule.js
import React, { useEffect, useState } from "react";
import "./CourseInfoModule.css";
import { getProgram } from "../api/Programme";
import {
  fetchCourseDetails,
  fetchAllCollegeCourses,
  fetchCoursesByStream,
  fetchCoursesByProgramme,
} from "../api/CollegeCourse";

const MAX_VISIBLE_ROWS = 6;

const CourseInfoModule = ({ collegeId }) => {
  const [streams, setStreams] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedStream, setSelectedStream] = useState(null);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);

  // Watch for screen resize to toggle between desktop and mobile
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      try {
        const [streamsData, allCoursesData] = await Promise.all([
          getProgram(),
          fetchAllCollegeCourses(collegeId),
        ]);
        setStreams(streamsData || []);
        setCourses(allCoursesData || []);
      } catch (err) {
        console.error("❌ Error fetching initial data:", err);
      } finally {
        setIsLoading(false);
      }
    };
    if (collegeId) loadInitialData();
  }, [collegeId]);

  const handleStreamClick = async (stream) => {
    setSelectedStream(stream);
    setSelectedProgram(null);
    setPrograms([]);
    setCourses([]);
    setIsLoading(true);
    try {
      const [courseData, programData] = await Promise.all([
        fetchCoursesByStream(collegeId, stream.pid),
        fetchCoursesByProgramme(stream.pid),
      ]);
      setCourses(courseData || []);
      setPrograms(programData || []);
    } catch (err) {
      console.error("❌ Error fetching courses for stream:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProgramClick = async (program) => {
    setSelectedProgram(program);
    setCourses([]);
    setIsLoading(true);
    try {
      const courseDetails = await fetchCourseDetails(collegeId, program.crid);
      setCourses(courseDetails || []);
    } catch (err) {
      console.error("❌ Error fetching course details:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredCourses = courses.filter((course) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (
      course.course?.course_name?.toLowerCase().includes(q) ||
      course.specialization?.toLowerCase().includes(q) ||
      course.fees_details?.toString().toLowerCase().includes(q)
    );
  });

  const isScrollable = filteredCourses.length > MAX_VISIBLE_ROWS;

  return (
    <div className="course-module">
      <h1 className="title">Courses & Fees</h1>

      {/* ===== STREAMS SECTION ===== */}
      <div className="filter-section">
        <h3 className="filter-label">Select Stream:</h3>

        {/* Desktop buttons */}
        {!isMobile && (
          <div className="filter-buttons">
            {streams.map((stream) => (
              <button
                key={stream.pid}
                className={
                  selectedStream?.pid === stream.pid
                    ? "filter-btn active"
                    : "filter-btn"
                }
                onClick={() => handleStreamClick(stream)}
              >
                {stream.programme_name}
              </button>
            ))}
          </div>
        )}

        {/* Mobile dropdown */}
        {isMobile && (
          <select
            className="filter-dropdown"
            value={selectedStream?.pid || ""}
            onChange={(e) => {
              const selected = streams.find(
                (s) => s.pid === parseInt(e.target.value)
              );
              if (selected) handleStreamClick(selected);
            }}
          >
            <option value="">Select Stream</option>
            {streams.map((stream) => (
              <option key={stream.pid} value={stream.pid}>
                {stream.programme_name}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* ===== PROGRAM SECTION ===== */}
      {programs.length > 0 && (
        <div className="filter-section">
          <h3 className="filter-label">Select Program:</h3>

          {/* Desktop buttons */}
          {!isMobile && (
            <div className="filter-buttons">
              {programs.map((program) => (
                <button
                  key={program.crid || program.program_id}
                  className={
                    selectedProgram === program
                      ? "filter-btn active"
                      : "filter-btn"
                  }
                  onClick={() => handleProgramClick(program)}
                >
                  {program.program_name || program.short_course_name}
                </button>
              ))}
            </div>
          )}

          {/* Mobile dropdown */}
          {isMobile && (
            <select
              className="filter-dropdown"
              value={selectedProgram?.crid || ""}
              onChange={(e) => {
                const selected = programs.find(
                  (p) =>
                    p.crid?.toString() === e.target.value ||
                    p.program_id?.toString() === e.target.value
                );
                if (selected) handleProgramClick(selected);
              }}
            >
              <option value="">Select Program</option>
              {programs.map((program) => (
                <option
                  key={program.crid || program.program_id}
                  value={program.crid || program.program_id}
                >
                  {program.program_name || program.short_course_name}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* ===== SEARCH INPUT ===== */}
      {!isLoading && (
        <div className="filter-section">
          <input
            type="text"
            placeholder="Search displayed courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      )}

      {/* ===== TABLE ===== */}
      {isLoading ? (
        <p>Loading courses...</p>
      ) : filteredCourses.length > 0 ? (
        <div className={`table-wrapper ${isScrollable ? "scrollable" : ""}`}>
          <table className="course-table">
            <thead>
              <tr>
                <th>Course Name</th>
                <th>Specialization</th>
                <th>Fees Details</th>
                <th>Intake</th>
                <th>Application Start</th>
                <th>Application End</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map((course, index) => (
                <tr key={course.ccid || index}>
                  <td>{course.course?.course_name || course.course_name || "-"}</td>
                  <td>{course.specialization || "-"}</td>
                  <td>{course.fees_details || "-"}</td>
                  <td>{course.intake || "-"}</td>
                  <td>{course.application_start || "-"}</td>
                  <td>{course.application_end || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No courses found for the selected criteria.</p>
      )}
    </div>
  );
};

export default CourseInfoModule;
