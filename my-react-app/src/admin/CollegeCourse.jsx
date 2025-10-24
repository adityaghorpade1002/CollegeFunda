import React, { useState, useEffect } from 'react';
import { fetchCoursesByProgramme, fetchAllProgrammes, saveCollegeCourse } from '../api/CollegeCourse'; // Adjust path
import './style/CollegeCourse.css'; // Your CSS file
import { useParams } from 'react-router-dom';

const categories = ["General", "OBC-NCL", "SC", "ST", "EWS", "PwD"];
const scoreTypes = ["Percentile", "Rank", "Marks", "Score"];

const CollegeCourse = () => {
    const { cid } = useParams();

    const initialFormData = {
        crid: '',
        pid: '',
        duration: '',
        description: '',
        fees_details: '',
        specialization: '',
        sub_specialization: '',
        course_mode: 'Offline',
        intake: '',
        application_start: '',
        application_end: '',
        shortlisting_info: '',
        certificates_info: '',
        addons_info: '',
    };

    // State for the main form
    const [formData, setFormData] = useState(initialFormData);
    const [programmes, setProgrammes] = useState([]);
    const [courses, setCourses] = useState([]);

    // State for dynamic nested data
    const [cutoffs, setCutoffs] = useState([{ year: new Date().getFullYear().toString(), round: '1', category: 'General', score_type: 'Percentile', score_value: '' }]);
    const [eligibility, setEligibility] = useState(['']); // Array of strings
    const [scholarships, setScholarships] = useState([{ name: '', detail: '' }]); // Array of objects
    const [admissionSteps, setAdmissionSteps] = useState([{ title: '', description: '' }]);
    // Loading and error states
    const [isLoading, setIsLoading] = useState(false);
    const [isCoursesLoading, setIsCoursesLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch initial programmes
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                setIsLoading(true);
                const programmesData = await fetchAllProgrammes();
                setProgrammes(programmesData);
            } catch (err) {
                setError("Failed to load programmes.");
            } finally {
                setIsLoading(false);
            }
        };
        loadInitialData();
    }, []);

    // Fetch courses when a programme is selected
    useEffect(() => {
        const getCourses = async () => {
            if (!formData.pid) {
                setCourses([]);
                return;
            }
            try {
                setIsCoursesLoading(true);
                const coursesData = await fetchCoursesByProgramme(formData.pid);
                setCourses(coursesData);
            } catch (err) {
                setError("Failed to load courses.");
            } finally {
                setIsCoursesLoading(false);
            }
        };
        getCourses();
    }, [formData.pid]);

    // --- GENERIC HANDLERS ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
            ...(name === 'pid' && { crid: '' }), // Reset course if programme changes
        }));
    };

    // Generic handler for arrays of simple strings (like eligibility)
    const handleArrayStringChange = (index, value, setState) => {
        setState(prev => {
            const newList = [...prev];
            newList[index] = value;
            return newList;
        });
    };

    // Generic handler for arrays of objects (like cutoffs, scholarships)
    const handleArrayObjectChange = (index, e, setState) => {
        const { name, value } = e.target;
        setState(prev => {
            const newList = [...prev];
            newList[index] = { ...newList[index], [name]: value };
            return newList;
        });
    };

    // Generic handler to add a new item to an array state
    const handleAddItem = (setState, newItem) => {
        setState(prev => [...prev, newItem]);
    };

    // Generic handler to remove an item from an array state
    const handleRemoveItem = (index, setState) => {
        setState(prev => prev.filter((_, i) => i !== index));
    };

    // --- SUBMIT HANDLER ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        const finalData = {
            ...formData,
            cid: cid,
            cutoffs: cutoffs,
            admissionSteps: admissionSteps.filter(step => step.title.trim() !== ''),
            eligibility: eligibility.filter(item => item.trim() !== ''), // Filter out empty strings
            scholarships: scholarships.filter(item => item.name.trim() !== ''), // Filter out empty scholarships
        };

        try {
            await saveCollegeCourse(finalData);
            alert('Course details saved successfully!');
            // Reset all state
            setFormData(initialFormData);
            setCutoffs([{ year: new Date().getFullYear().toString(), round: '1', category: 'General', score_type: 'Percentile', score_value: '' }]);
            setAdmissionSteps([{ title: '', description: '' }]);
            setEligibility(['']);
            setScholarships([{ name: '', detail: '' }]);
        } catch (err) {
            setError('Failed to save data. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading && programmes.length === 0) return <div>Loading form...</div>;
    if (error) return <div className="form-error">{error}</div>;

    return (

        <div className="college-course-form">
            <h2>Add Course Details for College (ID: {cid})</h2>
            <form onSubmit={handleSubmit}>
                {/* --- Main Course Details Section --- */}
                <div className="form-grid-course">
                    {/* Programme & Course Dropdowns */}
                    <div className="form-group-course">
                        <label>Programme</label>
                        <select name="pid" value={formData.pid} onChange={handleChange} required className="form-select-course">
                            <option value="">-- Select a Programme --</option>
                            {programmes.map(p => <option key={p.pid} value={p.pid}>{p.programme_name}</option>)}
                        </select>
                    </div>
                    <div className="form-group-course">
                        <label>Course Name</label>
                        <select name="crid" value={formData.crid} onChange={handleChange} required disabled={isCoursesLoading} className="form-select-course">
                            <option value="">-- Select a Course --</option>
                            {isCoursesLoading ? <option>Loading...</option> : courses.map(c => <option key={c.crid} value={c.crid}>{c.short_course_name}</option>)}
                        </select>
                    </div>
                    {/* Other text/number inputs */}
                    <div className="form-group-course">
                        <label>Duration (years)</label>
                        <input type="number" name="duration" style={{ padding: '12px' }} value={formData.duration} onChange={handleChange} required className="form-input-course" placeholder="e.g., 4" min="0" /* ADDED: min="0" */ />
                    </div>
                    <div className="form-group-course">
                        <label>Intake</label>
                        <input type="number" name="intake" style={{ padding: '12px' }} value={formData.intake} onChange={handleChange} required className="form-input-course" placeholder="e.g., 120" min="0" /* ADDED: min="0" */ />
                    </div>
                    <div className="form-group-course">
                        <label>Total Course Fees</label>
                        <input type="text" name="fees_details" style={{ padding: '12px' }} value={formData.fees_details} onChange={handleChange} placeholder="e.g., 5.5 Lakhs for 4 years" required className="form-input-course" />
                    </div>
                    <div className="form-group-course">
                        <label>Specialization</label>
                        <input type="text" name="specialization" style={{ padding: '12px' }} value={formData.specialization} onChange={handleChange} className="form-input-course" placeholder="e.g., Computer Science & Engineering" />
                    </div>
                    <div className="form-group-course">
                        <label>Sub Specialization</label>
                        <input type="text" name="sub_specialization" style={{ padding: '12px' }} value={formData.sub_specialization} onChange={handleChange} className="form-input-course" placeholder="e.g., AI & Machine Learning" />
                    </div>
                    <div className="form-group-course">
                        <label>Course Mode</label>
                        <select name="course_mode" style={{ padding: '12px' }} value={formData.course_mode} onChange={handleChange} className="form-select-course">
                            <option>Offline</option>
                            <option>Online</option>
                        </select>
                    </div>
                    <div className="form-group-course">
                        <label>Application Start</label>
                        <input type="date" name="application_start" style={{ padding: '12px' }} value={formData.application_start} onChange={handleChange} className="form-input-course" /* CHANGED: type to "date" */ />
                    </div>
                    <div className="form-group-course">
                        <label>Application End</label>
                        <input type="date" name="application_end" style={{ padding: '12px' }} value={formData.application_end} onChange={handleChange} className="form-input-course" /* CHANGED: type to "date" */ />
                    </div>

                    {/* Text Areas */}
                    <div className="form-group-course full-width-course">
                        <label>Course Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} rows="4" className="form-textarea-course" placeholder="A detailed overview of the course curriculum, objectives, and outcomes..."></textarea>
                    </div>
                    <div className="form-group-course full-width-course">
                        <label>Shortlisting Criteria</label>
                        <textarea name="shortlisting_info" value={formData.shortlisting_info} onChange={handleChange} rows="3" className="form-textarea-course" placeholder="e.g., Based on entrance exam score, followed by group discussion and personal interview..."></textarea>
                    </div>
                    <div className="form-group-course full-width-course">
                        <label>Certificates Provided</label>
                        <textarea name="certificates_info" value={formData.certificates_info} onChange={handleChange} rows="3" className="form-textarea-course" placeholder="List any additional industry-recognized certificates offered with the course..."></textarea>
                    </div>
                    <div className="form-group-course full-width-course">
                        <label>Add-Ons Information</label>
                        <textarea name="addons_info" value={formData.addons_info} onChange={handleChange} rows="3" className="form-textarea-course" placeholder="Mention any workshops, international exchange programs, industry collaborations, etc..."></textarea>
                    </div>
                </div>
                <br />
                <fieldset className="dynamic-section-course">
                    <legend>Admission Process Steps</legend>
                    {admissionSteps.map((step, index) => (
                        // FIXED: Added the "step-grid" class for correct layout
                        <div className="dynamic-entry-grid-course step-grid" key={index}>
                            <div className="step-number">{index + 1}</div>
                            <input
                                type="text"
                                name="title"
                                value={step.title}
                                onChange={(e) => handleArrayObjectChange(index, e, setAdmissionSteps)}
                                placeholder="Step Title (e.g., Application Form)"
                                className="form-input-course"
                            />
                            <input
                                type="text"
                                name="description"
                                value={step.description}
                                onChange={(e) => handleArrayObjectChange(index, e, setAdmissionSteps)}
                                placeholder="Step Description (e.g., Fill and submit online)"
                                className="form-input-course"
                            />
                            {admissionSteps.length > 1 && <button type="button" onClick={() => handleRemoveItem(index, setAdmissionSteps)} className="remove-btn-course">Remove</button>}
                        </div>
                    ))}
                    <button type="button" onClick={() => handleAddItem(setAdmissionSteps, { title: '', description: '' })} className="add-btn-course">+ Add Step</button>
                </fieldset>

                {/* --- UPDATED: Eligibility Section --- */}
                <fieldset className="dynamic-section-course">
                    <legend>Eligibility Criteria</legend>
                    {eligibility.map((item, index) => (
                        <div className="dynamic-entry-course" key={index}>
                            <input type="text" value={item} onChange={(e) => handleArrayStringChange(index, e.target.value, setEligibility)} placeholder="e.g., Minimum 50% in 10+2 with PCM" className="form-input-course" />
                            {eligibility.length > 1 && <button type="button" onClick={() => handleRemoveItem(index, setEligibility)} className="remove-btn-course">Remove</button>}
                        </div>
                    ))}
                    <button type="button" onClick={() => handleAddItem(setEligibility, '')} className="add-btn-course">+ Add Eligibility Criterion</button>
                </fieldset>

                {/* --- UPDATED: Scholarship Section --- */}
                <fieldset className="dynamic-section-course">
                    <legend>Scholarships</legend>
                    {scholarships.map((item, index) => (
                        <div className="dynamic-entry-grid-course" key={index}>
                            <input type="text" name="name" value={item.name} onChange={(e) => handleArrayObjectChange(index, e, setScholarships)} placeholder="Scholarship Name" className="form-input-course" />
                            <input type="text" name="detail" value={item.detail} onChange={(e) => handleArrayObjectChange(index, e, setScholarships)} placeholder="Scholarship Details" className="form-input-course" />
                            {scholarships.length > 1 && <button type="button" onClick={() => handleRemoveItem(index, setScholarships)} className="remove-btn-course">Remove</button>}
                        </div>
                    ))}
                    <button type="button" onClick={() => handleAddItem(setScholarships, { name: '', detail: '' })} className="add-btn-course">+ Add Scholarship</button>
                </fieldset>

                {/* --- Cutoff Section --- */}
                <fieldset className="cutoff-section">
                    <legend>Cutoff Information</legend>
                    {cutoffs.map((cutoff, index) => (
                        <div className="cutoff-entry" key={index}>
                            <input type="number" name="year" value={cutoff.year} onChange={e => handleArrayObjectChange(index, e, setCutoffs)} placeholder="Year" className="cutoff-input form-input-course" />
                            <input type="text" name="round" value={cutoff.round} onChange={e => handleArrayObjectChange(index, e, setCutoffs)} placeholder="Round" className="cutoff-input form-input-course" />
                            <select name="category" value={cutoff.category} onChange={e => handleArrayObjectChange(index, e, setCutoffs)} className="cutoff-select form-select-course">{categories.map(c => <option key={c}>{c}</option>)}</select>
                            <select name="score_type" value={cutoff.score_type} onChange={e => handleArrayObjectChange(index, e, setCutoffs)} className="cutoff-select form-select-course">{scoreTypes.map(t => <option key={t}>{t}</option>)}</select>
                            <input type="number" step="0.01" name="score_value" value={cutoff.score_value} onChange={e => handleArrayObjectChange(index, e, setCutoffs)} placeholder="Score" className="cutoff-input form-input-course" required />
                            {cutoffs.length > 1 && <button type="button" onClick={() => handleRemoveItem(index, setCutoffs)} className="remove-btn-course">Remove</button>}
                        </div>
                    ))}
                    <button type="button" onClick={() => handleAddItem(setCutoffs, { year: new Date().getFullYear().toString(), round: '1', category: 'General', score_type: 'Percentile', score_value: '' })} className="add-btn-course">+ Add Cutoff Entry</button>
                </fieldset>

                {/* --- Submit Button --- */}
                <div className="form-actions">
                    <button type="submit" className="submit-btn" disabled={isLoading}>{isLoading ? 'Saving...' : 'Save Course Details'}</button>
                </div>
            </form>
        </div>

    );
};

export default CollegeCourse;