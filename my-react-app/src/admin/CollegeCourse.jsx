// src/components/CollegeCourse.jsx

import React, { useState, useEffect } from 'react';
import { fetchCoursesByProgramme, fetchAllProgrammes, saveCollegeCourse } from '../api/CollegeCourse'; // Adjust path
import './style/CollegeCourse.css'; // Your CSS file
import { useParams } from 'react-router-dom';

const categories = ["General", "OBC-NCL", "SC", "ST", "EWS", "PwD"];
const scoreTypes = ["Percentile", "Rank", "Marks", "Score"];
// We receive the college ID as a prop
const CollegeCourse = () => {
    const [cutoffs, setCutoffs] = useState([
        { year : '2024', round: '1', category: 'General', score_type: 'Percentile', score_value: '' }
    ]);
    const initialState = {
        crid: '',
        pid: '',
        duration: '',
        description: '',
        fees_details: '', // UPDATED: This will now store an integer
        specialization: '',
        sub_specialization: '',
        course_mode: 'Offline', // Default value
        intake: '',
        eligibility: '',
        application_start: '',
        application_end: '',
        scholarship_info: '',
        shortlisting_info: '',
        certificates_info: '',
        addons_info: '',
    };
    const { cid } = useParams();
    const [formData, setFormData] = useState(initialState);
    const [courses, setCourses] = useState([]);
    const [programmes, setProgrammes] = useState([]);
     const [isCoursesLoading, setIsCoursesLoading] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch data for dropdowns when the component mounts
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                setLoading(true);
                const programmesData = await fetchAllProgrammes();
                setProgrammes(programmesData);
            } catch (err) {
                setError("Failed to load programmes. Please refresh.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadInitialData();
    }, []);

    // 2. NEW: This effect fetches courses whenever formData.pid changes
    useEffect(() => {
        const getCourses = async () => {
            if (!formData.pid) {
                setCourses([]); // Clear courses if no programme is selected
                return;
            }
            try {
                setIsCoursesLoading(true);
                const coursesData = await fetchCoursesByProgramme(formData.pid);
                setCourses(coursesData);
            } catch (err) {
                setError("Failed to load courses for the selected programme.");
                console.error(err);
            } finally {
                setIsCoursesLoading(false);
            }
        };

        getCourses();
    }, [formData.pid]); // Dependency array: this runs when formData.pid changes

    // 3. UPDATED: Handle change now resets the course when programme changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        // If the user selects a new programme, reset the course selection
        if (name === 'pid') {
            setFormData(prevState => ({
                ...prevState,
                pid: value,
                crid: '' // Reset the course ID
            }));
        } else {
            setFormData(prevState => ({
                ...prevState,
                [name]: value,
            }));
        }
    };

       const handleCutoffChange = (index, event) => {
        const { name, value } = event.target;
        const list = [...cutoffs];
        list[index][name] = value;
        setCutoffs(list);
    };

    // NEW: Handler to add a new, blank cutoff entry
    const handleAddCutoff = () => {
        setCutoffs([...cutoffs, { round: '1', category: 'General', score_type: 'Percentile', score_value: '' }]);
    };

    // NEW: Handler to remove a cutoff entry
    const handleRemoveCutoff = (index) => {
        const list = [...cutoffs];
        list.splice(index, 1);
        setCutoffs(list);
    };


      const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const finalData = { 
            ...formData, 
            cid: cid,
            cutoffs: cutoffs 
        };

        try {
            await saveCollegeCourse(finalData);
            alert('Course details saved successfully!');
            setFormData(initialState); 
            setCutoffs([{ round: '1', category: 'General', score_type: 'Percentile', score_value: '' }]); // Reset cutoffs
        } catch (err) {
            setError('Failed to save data. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (loading && courses.length === 0) return <div>Loading form...</div>;
    if (error) return <div className="form-error">{error}</div>;


    return (
        <div className="college-course-form">
            <h2>Add Course Details for College (ID: {cid})</h2>
            <form onSubmit={handleSubmit}>
                 {/* Programme Dropdown */}
                <div className="form-grid">
                     <div className="form-group">
                        <label htmlFor="pid">Programme</label>
                        <select id="pid" name="pid" value={formData.pid} onChange={handleChange} required>
                            <option value="">-- Select a Programme --</option>
                            {programmes.map(prog => (
                                <option key={prog.pid} value={prog.pid}>
                                    {prog.programme_name}
                                </option>
                            ))}
                        </select>
                    </div>
                    {/* Course Dropdown */}
                    <div className="form-group">
                        <label htmlFor="crid">Course Name</label>
                        <select id="crid" name="crid" value={formData.crid} onChange={handleChange} required>
                            <option value="">-- Select a Course --</option>
                            {courses.map(course => (
                                <option key={course.crid} value={course.crid}>
                                    {course.short_course_name}
                                </option>
                            ))}
                        </select>
                    </div>

                   
                   

                    {/* Duration */}
                    <div className="form-group">
                        <label htmlFor="duration">Duration (in years)</label>
                        <input type="number" id="duration" name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g., 4" required />
                    </div>

                    {/* Intake */}
                    <div className="form-group">
                        <label htmlFor="intake">Intake (Capacity)</label>
                        <input type="number" id="intake" name="intake" value={formData.intake} onChange={handleChange} placeholder="e.g., 120" required />
                    </div>

                    {/* UPDATED: Fees Details as a number input */}
                    <div className="form-group">
                        <label htmlFor="fees_details">Total Course Fees (INR)</label>
                        <input type="number" id="fees_details" name="fees_details" value={formData.fees_details} onChange={handleChange} placeholder="e.g., 500000" required />
                    </div>

                    {/* Specialization */}
                    <div className="form-group">
                        <label htmlFor="specialization">Specialization</label>
                        <input type="text" id="specialization" name="specialization" value={formData.specialization} onChange={handleChange} placeholder="e.g., Computer Science" />
                    </div>

                    {/* Sub Specialization */}
                    <div className="form-group">
                        <label htmlFor="sub_specialization">Sub Specialization</label>
                        <input type="text" id="sub_specialization" name="sub_specialization" value={formData.sub_specialization} onChange={handleChange} placeholder="e.g., AI & Machine Learning" />
                    </div>

                    {/* Course Mode */}
                    <div className="form-group">
                        <label htmlFor="course_mode">Course Mode</label>
                        <select id="course_mode" name="course_mode" value={formData.course_mode} onChange={handleChange}>
                            <option value="Offline">Offline</option>
                            <option value="Online">Online</option>
                        </select>
                    </div>

                    {/* Application Dates */}
                    <div className="form-group">
                        <label htmlFor="application_start">Application Start Date</label>
                        <input type="date" id="application_start" name="application_start" value={formData.application_start} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="application_end">Application End Date</label>
                        <input type="date" id="application_end" name="application_end" value={formData.application_end} onChange={handleChange} />
                    </div>

                    {/* Text Areas spanning full width */}
                    <div className="form-group full-width">
                        <label htmlFor="description">Course Description</label>
                        <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows="4" placeholder="Enter a detailed course description..."></textarea>
                    </div>
                    <div className="form-group full-width">
                        <label htmlFor="eligibility">Eligibility Criteria</label>
                        <textarea id="eligibility" name="eligibility" value={formData.eligibility} onChange={handleChange} rows="3" placeholder="e.g., Minimum 50% in 10+2 with PCM..."></textarea>
                    </div>

                    {/* ADDED: Remaining text area fields */}
                    <div className="form-group full-width">
                        <label htmlFor="scholarship_info">Scholarship Information</label>
                        <textarea id="scholarship_info" name="scholarship_info" value={formData.scholarship_info} onChange={handleChange} rows="3" placeholder="Mention any available scholarships..."></textarea>
                    </div>
                    <div className="form-group full-width">
                        <label htmlFor="shortlisting_info">Shortlisting Criteria</label>
                        <textarea id="shortlisting_info" name="shortlisting_info" value={formData.shortlisting_info} onChange={handleChange} rows="3" placeholder="e.g., Based on entrance exam score, group discussion, personal interview..."></textarea>
                    </div>
                    <div className="form-group full-width">
                        <label htmlFor="certificates_info">Certificates Provided</label>
                        <textarea id="certificates_info" name="certificates_info" value={formData.certificates_info} onChange={handleChange} rows="3" placeholder="List any additional certificates offered with the course..."></textarea>
                    </div>
                    <div className="form-group full-width">
                        <label htmlFor="addons_info">Add-Ons Information</label>
                        <textarea id="addons_info" name="addons_info" value={formData.addons_info} onChange={handleChange} rows="3" placeholder="Mention any workshops, foreign exposure, etc..."></textarea>
                    </div>

                </div>
                 <fieldset className="cutoff-section">
                    <legend>Cutoff Information (for a single year)</legend>
                    {cutoffs.map((cutoff, index) => (
                        <div className="cutoff-entry" key={index}>
                            <input
                                type="text"
                                name="year"
                                value={cutoff.year}
                                onChange={e => handleCutoffChange(index, e)}
                                placeholder="Year"
                                className="cutoff-input"
                            />
                            <input
                                type="text"
                                name="round"
                                value={cutoff.round}
                                onChange={e => handleCutoffChange(index, e)}
                                placeholder="Round"
                                className="cutoff-input"
                            />
                            <select
                                name="category"
                                value={cutoff.category}
                                onChange={e => handleCutoffChange(index, e)}
                                className="cutoff-select"
                            >
                                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                            <select
                                name="score_type"
                                value={cutoff.score_type}
                                onChange={e => handleCutoffChange(index, e)}
                                className="cutoff-select"
                            >
                                {scoreTypes.map(type => <option key={type} value={type}>{type}</option>)}
                            </select>
                             <input
                                type="number"
                                step="0.01"
                                name="score_value"
                                value={cutoff.score_value}
                                onChange={e => handleCutoffChange(index, e)}
                                placeholder="Score / Rank"
                                className="cutoff-input"
                                required
                            />
                            {cutoffs.length > 1 && (
                                <button type="button" onClick={() => handleRemoveCutoff(index)} className="remove-btn">
                                    Remove
                                </button>
                            )}
                        </div>
                    ))}
                    <button type="button" onClick={handleAddCutoff} className="add-btn">
                        + Add Another Cutoff Entry
                    </button>
                </fieldset>

                <div className="form-actions">
                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? 'Saving...' : 'Save Course Details'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CollegeCourse;