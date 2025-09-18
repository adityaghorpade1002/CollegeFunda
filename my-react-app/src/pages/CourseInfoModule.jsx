// src/components/CourseInfoModule.js
import React, { useEffect, useState } from "react";
import "./CourseInfoModule.css";
import { getProgram } from "../api/Programme";
import {
  fetchCourseDetails,
  fetchAllCollegeCourses,
  fetchCoursesByStream, // Assumed new API function
  fetchCoursesByProgramme
} from "../api/CollegeCourse";

const CourseInfoModule = ({ collegeId }) => {
  const [streams, setStreams] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedStream, setSelectedStream] = useState(null);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // Fetches initial data (all streams and all courses) on component mount
  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      try {
        const [streamsData, allCoursesData] = await Promise.all([
          getProgram(),
          fetchAllCollegeCourses(collegeId)
        ]);

        setStreams(streamsData || []);
        setCourses(allCoursesData || []);
      } catch (err) {
        console.error("❌ Error fetching initial data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    if (collegeId) {
      loadInitialData();
    }
  }, [collegeId]);

  // ✅ UPDATED: Handles clicking a stream button -> fetches COURSES directly
  const handleStreamClick = async (stream) => {
    setSelectedStream(stream);
    setSelectedProgram(null); // Reset program selection
    setPrograms([]);          // Clear programs array, as this step is now bypassed
    setCourses([]);           // Clear previous course list
    setIsLoading(true);
    try {
      // New logic: Fetch courses directly using collegeId and stream's pid
      const courseData = await fetchCoursesByStream(collegeId, stream.pid);
      const programData = await fetchCoursesByProgramme(stream.pid);
      setCourses(courseData || []);
      setPrograms(programData);
    } catch (err) {
      console.error("❌ Error fetching courses for stream:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // This function remains for any other logic that might use it,
  // but handleStreamClick no longer leads to it.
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
    const lowerSearch = searchTerm.toLowerCase();
    return (
      course.course?.course_name?.toLowerCase().includes(lowerSearch) ||
      course.specialization?.toLowerCase().includes(lowerSearch) ||
      course.fees_details?.toString().toLowerCase().includes(lowerSearch) ||
      course.eligibility?.toLowerCase().includes(lowerSearch)
    );
  });

  return (
    <div className="course-module">
      <h1 className="title">Courses & Fees</h1>

      {/* Streams Filter */}
      <div className="filter-section">
        <h3>Select Stream:</h3>
        <div className="filter-buttons">
          {streams.map((stream) => (
            <button
              key={stream.pid}
              className={selectedStream?.pid === stream.pid ? "active" : ""}
              onClick={() => handleStreamClick(stream)}
            >
              {stream.programme_name}
            </button>
          ))}
        </div>
      </div>

      {/* Programs Filter (This section will no longer appear from a stream click) */}
      {programs.length > 0 && (
        <div className="filter-section">
          <h3>Select Program:</h3>
            <div className="filter-buttons">
              {programs.map(program => (
                <button
                  key={program.crid || program.program_id}
                  className={selectedProgram === program ? 'active filter-btn' : 'filter-btn'}
                  onClick={() => handleProgramClick(program)}
                >
                  {program.program_name || program.short_course_name}
                </button>
              ))}
            </div>
        </div>
      )}

      {/* Search Bar */}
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

      {/* Courses Table */}
      {isLoading ? (
        <p>Loading courses...</p>
      ) : filteredCourses.length > 0 ? (
        <div className="table-wrapper">
          <table className="course-table">
            <thead>
              <tr>
                <th>Course Name</th>
                <th>Specialization</th>
                <th>Fees Details</th>
                <th>Eligibility</th>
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
                  <td>{course.eligibility || "-"}</td>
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