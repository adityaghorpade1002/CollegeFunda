import React, { useEffect, useState } from 'react';
import './CourseInfoModule.css';
import {getProgram} from '../api/Programme';
import { fetchCoursesByProgramme } from '../api/CollegeCourse';
import { set } from 'mongoose';

const coursesData = [
  {
    stream: 'Engineering',
    program: 'B.Tech',
    course: 'Computer Science',
    specialization: 'CSE',
    subSpecialization: 'AI & ML',
    intake: 120,
    duration: '4 Years',
    fees: '₹1,50,000',
    eligibility: '10+2 with PCM, Min 50%',
    entranceExams: 'JEE, CUET',
    cutOff: 'JEE 80 Percentile',
    shortlisting: 'Exam Score + Counselling',
    scholarships: 'Merit-based, Need-based',
    certificates: 'AI & ML Certification',
    addOns: 'Foreign Exposure, Workshops',
    applicationDates: 'Start: May 1 – End: June 30'
  },
  {
    stream: 'Engineering',
    program: 'B.Tech',
    course: 'Mechanical Engineering',
    specialization: 'Mechanical',
    subSpecialization: 'Robotics',
    intake: 90,
    duration: '4 Years',
    fees: '₹1,40,000',
    eligibility: '10+2 with PCM, Min 50%',
    entranceExams: 'JEE',
    cutOff: 'JEE 75 Percentile',
    shortlisting: 'Exam Score + Counselling',
    scholarships: 'Merit-based',
    certificates: 'CAD/CAM Certification',
    addOns: 'Industry Visits',
    applicationDates: 'Start: May 1 – End: June 30'
  },
  {
    stream: 'Engineering',
    program: 'M.Tech',
    course: 'Civil Engineering',
    specialization: 'Civil',
    subSpecialization: 'Structural Engineering',
    intake: 40,
    duration: '2 Years',
    fees: '₹1,20,000',
    eligibility: 'B.Tech in Civil, Min 55%',
    entranceExams: 'GATE',
    cutOff: 'GATE 60 Percentile',
    shortlisting: 'Exam Score + Interview',
    scholarships: 'Research Scholarships',
    certificates: 'Structural Design Certification',
    addOns: 'Field Projects',
    applicationDates: 'Start: April 1 – End: May 31'
  },
  {
    stream: 'Engineering',
    program: 'M.Tech',
    course: 'Electronics Engineering',
    specialization: 'ECE',
    subSpecialization: 'VLSI Design',
    intake: 35,
    duration: '2 Years',
    fees: '₹1,30,000',
    eligibility: 'B.Tech in Electronics, Min 55%',
    entranceExams: 'GATE',
    cutOff: 'GATE 65 Percentile',
    shortlisting: 'Exam Score + Interview',
    scholarships: 'Merit-based',
    certificates: 'VLSI Certification',
    addOns: 'Semiconductor Lab Training',
    applicationDates: 'Start: April 1 – End: May 31'
  },
  {
    stream: 'Management',
    program: 'MBA',
    course: 'Finance',
    specialization: 'Finance',
    subSpecialization: 'Investment Banking',
    intake: 60,
    duration: '2 Years',
    fees: '₹2,00,000',
    eligibility: 'Graduation Min 50%',
    entranceExams: 'CAT, XAT',
    cutOff: 'CAT 75 Percentile',
    shortlisting: 'Exam Score + GD-PI',
    scholarships: 'Merit-based',
    certificates: 'Financial Modelling Certification',
    addOns: 'International Business Tour',
    applicationDates: 'Start: March 1 – End: May 31'
  },
  {
    stream: 'Management',
    program: 'MBA',
    course: 'Marketing',
    specialization: 'Marketing',
    subSpecialization: 'Digital Marketing',
    intake: 60,
    duration: '2 Years',
    fees: '₹2,10,000',
    eligibility: 'Graduation Min 50%',
    entranceExams: 'CAT, MAT',
    cutOff: 'CAT 70 Percentile',
    shortlisting: 'Exam Score + GD-PI',
    scholarships: 'Category-based Scholarships',
    certificates: 'Digital Marketing Certification',
    addOns: 'Live Industry Projects',
    applicationDates: 'Start: March 1 – End: May 31'
  },
  {
    stream: 'Management',
    program: 'BBA',
    course: 'General Management',
    specialization: 'Management',
    subSpecialization: 'Entrepreneurship',
    intake: 80,
    duration: '3 Years',
    fees: '₹90,000',
    eligibility: '10+2 Any Stream, Min 50%',
    entranceExams: 'CUET',
    cutOff: 'CUET 60 Percentile',
    shortlisting: 'Exam Score + Interview',
    scholarships: 'Merit-based',
    certificates: 'Leadership Training Certificate',
    addOns: 'Startup Bootcamp',
    applicationDates: 'Start: April 15 – End: June 15'
  },
  {
    stream: 'Science',
    program: 'B.Sc',
    course: 'Physics',
    specialization: 'Physics',
    subSpecialization: 'Astrophysics',
    intake: 50,
    duration: '3 Years',
    fees: '₹60,000',
    eligibility: '10+2 Science, Min 50%',
    entranceExams: 'CUET',
    cutOff: 'CUET 55 Percentile',
    shortlisting: 'Exam Score',
    scholarships: 'Merit-based',
    certificates: 'Research Methodology Certification',
    addOns: 'Observatory Visits',
    applicationDates: 'Start: April 1 – End: June 1'
  },
  {
    stream: 'Science',
    program: 'M.Sc',
    course: 'Chemistry',
    specialization: 'Chemistry',
    subSpecialization: 'Organic Chemistry',
    intake: 40,
    duration: '2 Years',
    fees: '₹70,000',
    eligibility: 'B.Sc Chemistry, Min 50%',
    entranceExams: 'CUET PG',
    cutOff: 'CUET PG 60 Percentile',
    shortlisting: 'Exam Score',
    scholarships: 'Research Scholarships',
    certificates: 'Analytical Chemistry Certification',
    addOns: 'Industrial Training',
    applicationDates: 'Start: March 1 – End: May 15'
  },
  {
    stream: 'Science',
    program: 'B.Sc',
    course: 'Mathematics',
    specialization: 'Mathematics',
    subSpecialization: 'Data Analytics',
    intake: 60,
    duration: '3 Years',
    fees: '₹55,000',
    eligibility: '10+2 Science, Min 50%',
    entranceExams: 'CUET',
    cutOff: 'CUET 60 Percentile',
    shortlisting: 'Exam Score',
    scholarships: 'Need-based',
    certificates: 'Data Analytics Certification',
    addOns: 'Math Olympiad Training',
    applicationDates: 'Start: April 1 – End: June 1'
  },
  {
    stream: 'Science',
    program: 'M.Sc',
    course: 'Biotechnology',
    specialization: 'Biotech',
    subSpecialization: 'Genetic Engineering',
    intake: 30,
    duration: '2 Years',
    fees: '₹80,000',
    eligibility: 'B.Sc Life Sciences, Min 55%',
    entranceExams: 'CUET PG',
    cutOff: 'CUET PG 65 Percentile',
    shortlisting: 'Exam Score + Interview',
    scholarships: 'Merit-based',
    certificates: 'Gene Editing Certification',
    addOns: 'Lab-based Research Projects',
    applicationDates: 'Start: March 1 – End: May 15'
  },
  {
    stream: 'Law',
    program: 'LLB',
    course: 'Corporate Law',
    specialization: 'Corporate Law',
    subSpecialization: 'Mergers & Acquisitions',
    intake: 100,
    duration: '3 Years',
    fees: '₹1,00,000',
    eligibility: 'Graduation Min 45%',
    entranceExams: 'CLAT PG',
    cutOff: 'CLAT PG 60 Percentile',
    shortlisting: 'Exam Score + Interview',
    scholarships: 'Need-based',
    certificates: 'Corporate Law Certification',
    addOns: 'Courtroom Training',
    applicationDates: 'Start: April 1 – End: June 1'
  },
  {
    stream: 'Law',
    program: 'BA LLB',
    course: 'Integrated Law',
    specialization: 'Constitutional Law',
    subSpecialization: 'Human Rights',
    intake: 120,
    duration: '5 Years',
    fees: '₹1,20,000',
    eligibility: '10+2 Any Stream, Min 50%',
    entranceExams: 'CLAT UG',
    cutOff: 'CLAT UG 60 Percentile',
    shortlisting: 'Exam Score + Counselling',
    scholarships: 'Merit-based',
    certificates: 'Human Rights Certification',
    addOns: 'NGO Internships',
    applicationDates: 'Start: March 1 – End: May 30'
  },
  {
    stream: 'Commerce',
    program: 'B.Com',
    course: 'General',
    specialization: 'Finance & Accounts',
    subSpecialization: 'Taxation',
    intake: 100,
    duration: '3 Years',
    fees: '₹75,000',
    eligibility: '10+2 Commerce, Min 50%',
    entranceExams: 'CUET',
    cutOff: 'CUET 55 Percentile',
    shortlisting: 'Exam Score',
    scholarships: 'Merit-based',
    certificates: 'GST Practitioner Certification',
    addOns: 'Stock Market Workshops',
    applicationDates: 'Start: April 15 – End: June 15'
  },
  {
    stream: 'Commerce',
    program: 'M.Com',
    course: 'Accounting & Finance',
    specialization: 'Finance',
    subSpecialization: 'Corporate Finance',
    intake: 50,
    duration: '2 Years',
    fees: '₹85,000',
    eligibility: 'B.Com Min 50%',
    entranceExams: 'CUET PG',
    cutOff: 'CUET PG 60 Percentile',
    shortlisting: 'Exam Score',
    scholarships: 'Need-based',
    certificates: 'Financial Analytics Certification',
    addOns: 'Case Study Competitions',
    applicationDates: 'Start: March 15 – End: May 15'
  },
  {
    stream: 'Arts',
    program: 'BA',
    course: 'English Literature',
    specialization: 'English',
    subSpecialization: 'Creative Writing',
    intake: 70,
    duration: '3 Years',
    fees: '₹50,000',
    eligibility: '10+2 Any Stream, Min 50%',
    entranceExams: 'CUET',
    cutOff: 'CUET 50 Percentile',
    shortlisting: 'Exam Score',
    scholarships: 'Merit-based',
    certificates: 'Content Writing Certification',
    addOns: 'Literature Festivals',
    applicationDates: 'Start: April 10 – End: June 10'
  },
  {
    stream: 'Arts',
    program: 'MA',
    course: 'History',
    specialization: 'History',
    subSpecialization: 'Archaeology',
    intake: 40,
    duration: '2 Years',
    fees: '₹60,000',
    eligibility: 'BA History Min 50%',
    entranceExams: 'CUET PG',
    cutOff: 'CUET PG 55 Percentile',
    shortlisting: 'Exam Score',
    scholarships: 'Need-based',
    certificates: 'Heritage Management Certification',
    addOns: 'Museum Visits',
    applicationDates: 'Start: March 20 – End: May 30'
  },
  {
    stream: 'Computer Applications',
    program: 'BCA',
    course: 'Computer Applications',
    specialization: 'IT',
    subSpecialization: 'Cloud Computing',
    intake: 80,
    duration: '3 Years',
    fees: '₹85,000',
    eligibility: '10+2 Any Stream, Min 50%',
    entranceExams: 'CUET',
    cutOff: 'CUET 55 Percentile',
    shortlisting: 'Exam Score',
    scholarships: 'Merit-based',
    certificates: 'AWS Cloud Practitioner',
    addOns: 'Hackathons',
    applicationDates: 'Start: April 1 – End: June 1'
  },
  {
    stream: 'Computer Applications',
    program: 'MCA',
    course: 'Computer Applications',
    specialization: 'Software Development',
    subSpecialization: 'AI & ML',
    intake: 60,
    duration: '2 Years',
    fees: '₹1,10,000',
    eligibility: 'BCA Min 50%',
    entranceExams: 'NIMCET',
    cutOff: 'NIMCET 70 Percentile',
    shortlisting: 'Exam Score',
    scholarships: 'Merit-based',
    certificates: 'Full Stack Development',
    addOns: 'Start-up Incubation Support',
    applicationDates: 'Start: March 15 – End: May 15'
  }
];

const CourseInfoModule = (cid) => {
  const [streamFilter, setStreamFilter] = useState('All');
  const [courseFilter, setCourseFilter] = useState('All');
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [stream , setStream] = useState([]);
  const [course, setCourse] = useState([]);

  useEffect(() => {
  const fetchData = async () => {
    try {
      const streamData = await getProgram();
      setStream(streamData);
      console.log("Stream data:", JSON.stringify(streamData, null, 2));
    } catch (err) {
      console.error(err);
    }
  };

  fetchData();
}, []);


const getFilteredCourses = () => {
  const lowerSearch = searchTerm.toLowerCase();

  return coursesData.filter(course => {
    const matchesStream =
      streamFilter && streamFilter !== 'All'
        ? course.stream === streamFilter
        : true;

    // const matchesProgram =
    //   programFilter && programFilter !== 'All'
    //     ? course.program === programFilter
    //     : true;

    const matchesSearch = searchTerm
      ? [
          course.stream,
          course.program,
          course.course,            // Course Name
          course.specialization,
          course.subSpecialization,
          course.intake,
          course.duration,
          String(course.fees),
          course.eligibility,
          course.entranceExams,
          course.cutOff,
          course.shortlisting,
          course.scholarships,
          course.certificates,
          course.addOns,
          course.applicationDates
        ]
          .filter(Boolean) // remove undefined/null
          .some(field => field.toString().toLowerCase().includes(lowerSearch))
      : true;

    // return matchesStream && matchesProgram && matchesSearch;
  });
};



  const uniqueStreams = ['All', ...new Set(coursesData.map(course => course.stream))];
  const uniquePrograms = ['All', ...new Set(coursesData.map(course => course.program))];

  const handleShowPopup = (program) => {
    setSelectedProgram(program);
  };

  const handleClosePopup = () => {
    setSelectedProgram(null);
  };

  const groupedPrograms = [...new Set(getFilteredCourses().map(c => c.program))];

  async function getCourses(pid) {
    try{
      
      const courseData = await fetchCoursesByProgramme(pid);
      setCourse(courseData);
      console.log("Course Data :", JSON.stringify(courseData, null, 2));
    }
    catch (err) {
      console.log(err)
    }
  }

  // function courseDetals(cid, short_course_name) {
  //   try{
  //     const courseDetails= await 
  //   }
  //   catch (err){
  //     console.log(err)
  //   }
  // }

  return (
    <div className="course-module">
      <h1 className="title">Courses & Fees ({coursesData.length} Courses)</h1>

   {/* Combined Filters */}
<div className="filters">
  <div className="filter-section">
    <label className="filter-label">Filter by Stream & Program:</label>
     <div className="filter-buttons">
      <div className="stream-section">
  {stream.map(st => (
    <button
      key={st.pid}
      className={`filter-btn ${streamFilter === st ? 'active' : ''}`}
      onClick={() => getCourses(st.pid)}
    >
      {st.programme_name}
    </button>
  ))}
</div>

{/* Show courses only when available */}
{course.length > 0 && (
  <div className="course-section" style={{ marginTop: "20px" }}>
    <h4 className="course-title" style={{ marginBottom: "10px", alignItems: "start" }}>
      Courses
    </h4>
    {course.map(c => (
      <button
        key={c.cid || c.course_id}
        className={`filter-btn ${courseFilter === c.short_course_name ? 'active' : ''}`}
        onClick={() => setCourseFilter(c.short_course_name)}
        style={{justifyContent: "space-between"}}
      >
        {c.short_course_name}
      </button>
    ))}
  </div>
)}

    </div> 
  </div>

  {/* Search by Fee or Other Fields */}
  <div className="filter-section">
    <label className="filter-label">Search by Fee / Eligibility / Dates:</label>
    <input
      type="text"
      className="search-input"
      placeholder="Enter fee, eligibility, or date..."
      value={searchTerm}
      onChange={e => setSearchTerm(e.target.value)}
    />
  </div>
</div>



      {/* Main Table */}
     <div className={`table-wrapper ${groupedPrograms.length > 10 ? 'scrollable' : ''}`}>
  <table className="course-table">
          <thead>
            <tr>
              <th>Program</th>
              <th>Fees</th>
              <th>Eligibility</th>
              <th>Application Dates</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {groupedPrograms.map((program, index) => {
              const programCourses = getFilteredCourses().filter(c => c.program === program);
              const firstCourse = programCourses[0];
              return (
                <tr key={index}>
                  <td>
                    {program} <br />
                    <span
                      className="course-count"
                      onClick={() => handleShowPopup(program)}
                    >
                      {programCourses.length} Courses
                    </span>
                  </td>
                  <td>{firstCourse.fees}</td>
                  <td>{firstCourse.eligibility}</td>
                  <td>{firstCourse.applicationDates}</td>
                  <td>
                    <button className="apply-btn">Apply Now</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Popup */}
    {/* Popup Modal */}
{selectedProgram && (
  <div className="popup-overlay">
    <div className="popup-box">
      {/* Top sticky X button */}
      <button className="popup-close top" onClick={handleClosePopup} aria-label="Close">
        &times;
      </button>

      <h2>{selectedProgram} - All Courses</h2>

      <table className="course-table popup-table">
        <thead>
          <tr>
            <th>Stream</th>
            <th>Program</th>
            <th>Course</th>
            <th>Specialization</th>
            <th>Sub-Specialization</th>
            <th>Intake</th>
            <th>Duration</th>
            <th>Fees</th>
            <th>Eligibility</th>
            <th>Entrance Exams</th>
            <th>Cut Off</th>
            <th>Shortlisting</th>
            <th>Scholarships</th>
            <th>Certificates</th>
            <th>Add Ons</th>
            <th>Application Dates</th>
          </tr>
        </thead>
        <tbody>
          {getFilteredCourses()
            .filter(course => course.program === selectedProgram)
            .map((course, index) => (
              <tr key={index}>
                <td>{course.stream}</td>
                <td>{course.program}</td>
                <td>{course.course}</td>
                <td>{course.specialization}</td>
                <td>{course.subSpecialization}</td>
                <td>{course.intake}</td>
                <td>{course.duration}</td>
                <td>{course.fees}</td>
                <td>{course.eligibility}</td>
                <td>{course.entranceExams}</td>
                <td>{course.cutOff}</td>
                <td>{course.shortlisting}</td>
                <td>{course.scholarships}</td>
                <td>{course.certificates}</td>
                <td>{course.addOns}</td>
                <td>{course.applicationDates}</td>
              </tr>
            ))}
        </tbody>
      </table>

      {/* Bottom Close Button */}
     
    </div>
  </div>
)}


  </div>
  );
};

export default CourseInfoModule;