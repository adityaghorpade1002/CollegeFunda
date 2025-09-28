import React, { useState, useEffect, useMemo } from 'react';
import './Cutoff.css';
import { fetchAllCutoffsByCollege } from '../api/CollegeCourse';

const Cutoff = ({ collegeId }) => {
  const [allCutoffs, setAllCutoffs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for user selections
  const [availableCourses, setAvailableCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [selectedExam, setSelectedExam] = useState('');
  const [selectedYear, setSelectedYear] = useState('');

  useEffect(() => {
    // ... data fetching logic remains the same
    if (!collegeId) { setLoading(false); return; }
    const loadCutoffData = async () => {
      try {
        setLoading(true);
        const data = await fetchAllCutoffsByCollege(collegeId);
        setAllCutoffs(data);
        if (data.length > 0) {
          const coursesMap = new Map();
          data.forEach(c => {
            if (c.college_course) {
              coursesMap.set(c.college_course.ccid, c.college_course);
            }
          });
          const uniqueCourses = Array.from(coursesMap.values());
          setAvailableCourses(uniqueCourses);
          if (uniqueCourses.length > 0) {
            setSelectedCourseId(uniqueCourses[0].ccid);
          }
        }
      } catch (err) {
        setError('Failed to load cutoff data.');
      } finally {
        setLoading(false);
      }
    };
    loadCutoffData();
  }, [collegeId]);

  // 👇 This is the main section that changes
  const { availableExams, availableYears, pivotedData, tableHeaders } = useMemo(() => {
    if (!selectedCourseId) return { availableExams: [], availableYears: [], pivotedData: [], tableHeaders: [] };

    const courseCutoffs = allCutoffs.filter(c => c.ccid === selectedCourseId);

    const exams = [...new Set(courseCutoffs.map(c => c.exam_name))];
    const years = [...new Set(courseCutoffs.map(c => c.year))];

    const currentExam = exams.includes(selectedExam) ? selectedExam : exams[0] || '';
    const currentYear = years.includes(selectedYear) ? selectedYear : years[0] || '';

    if (selectedExam !== currentExam) setSelectedExam(currentExam);
    if (selectedYear !== currentYear) setSelectedYear(currentYear);

    const filteredForPivot = courseCutoffs.filter(
      c => c.exam_name === currentExam && c.year === currentYear
    );

    // --- Data Transformation Logic ---
    const uniqueRounds = [...new Set(filteredForPivot.map(c => c.round))].sort();
    const headers = ['Category', ...uniqueRounds.map(r => `Round ${r}`)];

    const dataByCategory = new Map();
    filteredForPivot.forEach(cutoff => {
      if (!dataByCategory.has(cutoff.category)) {
        dataByCategory.set(cutoff.category, {});
      }
      dataByCategory.get(cutoff.category)[`Round ${cutoff.round}`] = cutoff.score_value;
    });

    const pivot = Array.from(dataByCategory.entries()).map(([category, rounds]) => ({
      category,
      ...rounds
    }));

    return {
      availableExams: exams,
      availableYears: years,
      pivotedData: pivot,
      tableHeaders: headers
    };
  }, [selectedCourseId, allCutoffs, selectedExam, selectedYear]);

  if (loading) return <p className="loading-message">Loading cutoff data...</p>;
  if (error) return <p className="error-message">{error}</p>;
  if (allCutoffs.length === 0) return <p>No cutoff data available for this college.</p>;

  return (
    <div className="cutoff-container">
      <h2 className="cutoff-title">Cutoff Details</h2>
      <div className="cutoff-filters">
        {/* ... filter dropdowns remain the same ... */}
        <div className="filter-group">
          <label htmlFor="course-select">Course:</label>
          <select id="course-select" value={selectedCourseId} onChange={e => setSelectedCourseId(Number(e.target.value))}>
            {availableCourses.map(course => (
              <option key={course.ccid} value={course.ccid}>
                {course.course.course_name} {course.specialization ? `(${course.specialization})` : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Exam Filter Dropdown */}
        <div className="filter-group">
          <label htmlFor="exam-select">Exam:</label>
          <select id="exam-select" value={selectedExam} onChange={e => setSelectedExam(e.target.value)}>
            {availableExams.map(exam => <option key={exam} value={exam}>{exam}</option>)}
          </select>
        </div>

        {/* Year Filter Dropdown */}
        <div className="filter-group">
          <label htmlFor="year-select">Year:</label>
          <select id="year-select" value={selectedYear} onChange={e => setSelectedYear(e.target.value)}>
            {availableYears.map(year => <option key={year} value={year}>{year}</option>)}
          </select>
        </div>
      </div>

      <div className="cutoff-table-container">
        <table className="cutoff-table">
          <thead>
            <tr>
              {/* Render dynamic headers */}
              {tableHeaders.map(header => <th key={header}>{header}</th>)}
            </tr>
          </thead>
          <tbody>
            {pivotedData.length > 0 ? (
              pivotedData.map(row => (
                <tr key={row.category}>
                  {/* 👇 FIX: Render the category cell first, then loop through the rest */}
                  <td key={row.category}>{row.category}</td>

                  {/* Now, loop through the headers, skipping the first one ('Category') */}
                  {tableHeaders.slice(1).map(header => (
                    <td key={`${row.category}-${header}`}>
                      {row[header] || '-'}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={tableHeaders.length || 1}>No data available for this selection.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Cutoff;