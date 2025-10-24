import React, { useState, useEffect } from 'react';
import { fetchCollegeCourseById, updateCollegeCourse } from '../../api/CollegeCourse'; // Adjust path
import '../style/CollegeCourse.css'; // Your CSS file
import { useParams, useNavigate } from 'react-router-dom';

const categories = ["General", "OBC-NCL", "SC", "ST", "EWS", "PwD"];
const scoreTypes = ["Percentile", "Rank", "Marks", "Score"];

const CollegeCourseEdit = () => {
    const { cid, ccid } = useParams();
    const navigate = useNavigate();

    // State for all form data, initialized to null
    const [formData, setFormData] = useState(null);
    const [admissionSteps, setAdmissionSteps] = useState([]);
    const [eligibility, setEligibility] = useState([]);
    const [scholarships, setScholarships] = useState([]);
    const [cutoffs, setCutoffs] = useState([]);
    
    // Loading and error states
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);
    const [error, setError] = useState(null);

    // Fetch all existing course data when the component mounts
    useEffect(() => {
        const loadCourseData = async () => {
            try {
                const data = await fetchCollegeCourseById(ccid);
                if (!data) {
                    throw new Error("Course data not found.");
                }
                
                // Separate the main course data from the nested arrays returned by the API
                const { cutoff, eligibility_criteria, scholarship, admission_process_steps, ...mainData } = data;
                
                setFormData(mainData);
                setCutoffs(cutoff || []);
                setEligibility(eligibility_criteria.map(e => e.value) || ['']);
                setScholarships(scholarship.map(s => ({ name: s.scholarship_name, detail: s.scholarship_detail })) || [{ name: '', detail: '' }]);
                setAdmissionSteps(admission_process_steps || [{ title: '', description: '' }]);

            } catch (err) {
                setError("Failed to load course data. Please try again.");
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };
        loadCourseData();
    }, [ccid]);

    // --- GENERIC HANDLERS ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleArrayStringChange = (index, value, setState) => {
        setState(prev => prev.map((item, i) => (i === index ? value : item)));
    };

    const handleArrayObjectChange = (index, e, setState) => {
        const { name, value } = e.target;
        setState(prev => prev.map((item, i) => (i === index ? { ...item, [name]: value } : item)));
    };

    const handleAddItem = (setState, newItem) => {
        setState(prev => [...prev, newItem]);
    };

    const handleRemoveItem = (index, setState) => {
        setState(prev => prev.filter((_, i) => i !== index));
    };
    
    // --- SUBMIT HANDLER ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsUpdating(true);
        setError(null);

        const finalData = { 
            ...formData, 
            cutoffs, 
            admissionSteps: admissionSteps.filter(s => s.title.trim() !== ''),
            eligibility: eligibility.filter(e => e.trim() !== ''),
            scholarships: scholarships.filter(s => s.name.trim() !== '')
        };
        
        try {
            await updateCollegeCourse(ccid, finalData);
            alert('Course updated successfully!');
            navigate(`/admin/college-edit/${cid}`); // Navigate back to the main college edit page
        } catch (err) {
            setError('Failed to update data. Please try again.');
            console.error(err);
        } finally {
            setIsUpdating(false);
        }
    };
    
    if (isLoading) return <div>Loading course data...</div>;
    if (error) return <div className="form-error">{error}</div>;
    if (!formData) return <div className="form-error">Course data could not be found.</div>;

    return (
        <div className="college-course-form">
            <h2>Edit Course: {formData.specialization || `ID ${ccid}`}</h2>
            <form onSubmit={handleSubmit}>
                {/* --- Main Course Details Section --- */}
                <div className="form-grid-course">
                    <div className="form-group-course"><label>Duration (years)</label><input type="number" name="duration" value={formData.duration || ''} onChange={handleChange} required className="form-input-course" min="0"/></div>
                    <div className="form-group-course"><label>Intake</label><input type="number" name="intake" value={formData.intake || ''} onChange={handleChange} required className="form-input-course" min="0"/></div>
                    <div className="form-group-course"><label>Total Course Fees</label><input type="text" name="fees_details" value={formData.fees_details || ''} onChange={handleChange} placeholder="e.g., 5.5 Lakhs for 4 years" required className="form-input-course"/></div>
                    <div className="form-group-course"><label>Specialization</label><input type="text" name="specialization" value={formData.specialization || ''} onChange={handleChange} className="form-input-course"/></div>
                    <div className="form-group-course"><label>Sub Specialization</label><input type="text" name="sub_specialization" value={formData.sub_specialization || ''} onChange={handleChange} className="form-input-course"/></div>
                    <div className="form-group-course"><label>Course Mode</label><select name="course_mode" value={formData.course_mode || 'Offline'} onChange={handleChange} className="form-select-course"><option>Offline</option><option>Online</option></select></div>
                    <div className="form-group-course"><label>Application Start</label><input type="date" name="application_start" value={formData.application_start || ''} onChange={handleChange} className="form-input-course"/></div>
                    <div className="form-group-course"><label>Application End</label><input type="date" name="application_end" value={formData.application_end || ''} onChange={handleChange} className="form-input-course"/></div>
                    <div className="form-group-course full-width-course"><label>Course Description</label><textarea name="description" value={formData.description || ''} onChange={handleChange} rows="4" className="form-textarea-course"></textarea></div>
                    <div className="form-group-course full-width-course"><label>Shortlisting Criteria</label><textarea name="shortlisting_info" value={formData.shortlisting_info || ''} onChange={handleChange} rows="3" className="form-textarea-course"></textarea></div>
                    <div className="form-group-course full-width-course"><label>Certificates Provided</label><textarea name="certificates_info" value={formData.certificates_info || ''} onChange={handleChange} rows="3" className="form-textarea-course"></textarea></div>
                    <div className="form-group-course full-width-course"><label>Add-Ons Information</label><textarea name="addons_info" value={formData.addons_info || ''} onChange={handleChange} rows="3" className="form-textarea-course"></textarea></div>
                </div>

                {/* --- Admission Process Section --- */}
                <fieldset className="dynamic-section-course">
                    <legend>Admission Process Steps</legend>
                    {admissionSteps.map((step, index) => (
                        <div className="dynamic-entry-grid-course step-grid" key={index}>
                            <div className="step-number">{index + 1}</div>
                            <input type="text" name="title" value={step.title} onChange={(e) => handleArrayObjectChange(index, e, setAdmissionSteps)} placeholder="Step Title" className="form-input-course"/>
                            <input type="text" name="description" value={step.description} onChange={(e) => handleArrayObjectChange(index, e, setAdmissionSteps)} placeholder="Step Description" className="form-input-course"/>
                            {admissionSteps.length > 1 && <button type="button" onClick={() => handleRemoveItem(index, setAdmissionSteps)} className="remove-btn-course">Remove</button>}
                        </div>
                    ))}
                    <button type="button" onClick={() => handleAddItem(setAdmissionSteps, { title: '', description: '' })} className="add-btn-course">+ Add Step</button>
                </fieldset>

                {/* --- Eligibility Section --- */}
                <fieldset className="dynamic-section-course">
                    <legend>Eligibility Criteria</legend>
                    {eligibility.map((item, index) => (
                        <div className="dynamic-entry-course" key={index}>
                            <input type="text" value={item} onChange={(e) => handleArrayStringChange(index, e.target.value, setEligibility)} placeholder="e.g., Minimum 50% in 10+2 with PCM" className="form-input-course"/>
                            {eligibility.length > 1 && <button type="button" onClick={() => handleRemoveItem(index, setEligibility)} className="remove-btn-course">Remove</button>}
                        </div>
                    ))}
                    <button type="button" onClick={() => handleAddItem(setEligibility, '')} className="add-btn-course">+ Add Eligibility Criterion</button>
                </fieldset>

                {/* --- Scholarship Section --- */}
                <fieldset className="dynamic-section-course">
                    <legend>Scholarships</legend>
                    {scholarships.map((item, index) => (
                        <div className="dynamic-entry-grid-course" key={index}>
                            <input type="text" name="name" value={item.name} onChange={(e) => handleArrayObjectChange(index, e, setScholarships)} placeholder="Scholarship Name" className="form-input-course"/>
                            <input type="text" name="detail" value={item.detail} onChange={(e) => handleArrayObjectChange(index, e, setScholarships)} placeholder="Scholarship Details" className="form-input-course"/>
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
                            <input type="number" name="year" value={cutoff.year} onChange={e => handleArrayObjectChange(index, e, setCutoffs)} placeholder="Year" className="cutoff-input form-input-course"/>
                            <input type="text" name="round" value={cutoff.round} onChange={e => handleArrayObjectChange(index, e, setCutoffs)} placeholder="Round" className="cutoff-input form-input-course"/>
                            <select name="category" value={cutoff.category} onChange={e => handleArrayObjectChange(index, e, setCutoffs)} className="cutoff-select form-select-course">{categories.map(c => <option key={c}>{c}</option>)}</select>
                            <select name="score_type" value={cutoff.score_type} onChange={e => handleArrayObjectChange(index, e, setCutoffs)} className="cutoff-select form-select-course">{scoreTypes.map(t => <option key={t}>{t}</option>)}</select>
                            <input type="number" step="0.01" name="score_value" value={cutoff.score_value} onChange={e => handleArrayObjectChange(index, e, setCutoffs)} placeholder="Score" className="cutoff-input form-input-course" required/>
                            {cutoffs.length > 1 && <button type="button" onClick={() => handleRemoveItem(index, setCutoffs)} className="remove-btn-course">Remove</button>}
                        </div>
                    ))}
                    <button type="button" onClick={() => handleAddItem(setCutoffs, { year: new Date().getFullYear().toString(), round: '1', category: 'General', score_type: 'Percentile', score_value: '' })} className="add-btn-course">+ Add Cutoff Entry</button>
                </fieldset>
                
                <div className="form-actions">
                    <button type="button" onClick={() => navigate(`/admin/college-edit/${cid}`)} className="cancel-btn">Cancel</button>
                    <button type="submit" className="submit-btn" disabled={isUpdating}>
                        {isUpdating ? 'Updating...' : 'Update Course Details'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CollegeCourseEdit;