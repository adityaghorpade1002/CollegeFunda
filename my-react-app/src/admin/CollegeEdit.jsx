import React, { useState, useEffect, useCallback, useRef } from 'react'; // NEW: Added useRef
import { useParams } from 'react-router-dom';
import { getCollegeById, getCollegeRelatedData, getCollegeCourses, getCollegeDepartments } from '../api/College'; // Adjust path
import { useNavigate } from 'react-router-dom';
import { updateCollege } from '../api/College'; // NEW: Import your update function
import './style/CollegeEdit.css';

// Reusable Spinner Component (no changes)
const Spinner = () => (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <div className="spinner"></div>
    </div>
);

const CollegeEdit = () => {
    const navigate = useNavigate();
    const { cid } = useParams();

    // State Management
    const [college, setCollege] = useState(null);
    const [relatedData, setRelatedData] = useState({ /* ... no changes ... */ });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // NEW: State for logo file and preview
    const [logoFile, setLogoFile] = useState(null); // To hold the actual File object
    const [logoPreview, setLogoPreview] = useState(''); // To hold the preview URL
    const fileInputRef = useRef(null); // NEW: Ref to programmatically click the hidden file input

    // Data Fetching (no changes)
    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setLoading(true);
                const [collegeDetails, collegeCourses, collegeDepartments, collegeRelatedData] = await Promise.all([
                    getCollegeById(cid),
                    getCollegeCourses(cid),
                    getCollegeDepartments(cid),
                    getCollegeRelatedData(cid)
                ]);
                setCollege(collegeDetails);
                setRelatedData({
                    ...collegeRelatedData,
                    courses: collegeCourses,
                    departments: collegeDepartments
                });
                setError(null);
            } catch (err) {
                console.error("Failed to fetch college data:", err);
                setError("Could not load college data. Please try again.");
            } finally {
                setLoading(false);
            }
        };
        fetchAllData();
    }, [cid]);

    // Handlers
    const handleInputChange = useCallback((e) => {
        const { name, value } = e.target;
        setCollege(prev => ({ ...prev, [name]: value }));
    }, []);

    // NEW: Handler for when a new logo is selected
    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setLogoFile(file); // Store the file object
            setLogoPreview(URL.createObjectURL(file)); // Create a temporary URL for preview
        }
    };

    // MODIFIED: Form submission now handles FormData for file uploads
    const handleFormSubmit = async (e) => {
        e.preventDefault();


        const formData = new FormData();

        // Append all text fields from the 'college' state
        for (const key in college) {
            if (key !== 'college_logo') { // Don't append the old logo URL string
                formData.append(key, college[key]);
            }
        }

        // If a new logo file was selected, append it
        if (logoFile) {
            formData.append('college_logo', logoFile);
        }

        try {
            // This is where you call your API with the FormData
            // await updateCollege(cid, formData); 
            await updateCollege(cid, formData);
            console.log("Submitting FormData to the backend...");
            for (let [key, value] of formData.entries()) {
                console.log(key, value);
            }
            alert("College data updated successfully! (Check console for FormData)");
            console.log(formData);
        } catch (err) {
            console.error("Failed to update college:", err);
            alert("An error occurred while updating. Please try again.");
        }
    };

    // Placeholder actions (no changes)
    const handleAddItem = (type) =>{
        if(type=="Course"){
            navigate(`/college-course/${cid}`);
        }
    }
    const handleEditItem = (type, itemId) => alert(`Editing ${type} with ID: ${itemId}`);
    const handleRemoveItem = (type, itemId) => alert(`Removing ${type} with ID: ${itemId}`);

    // Render Logic
    if (loading) return <Spinner />;
    if (error) return <div className="error-message">{error}</div>;

    return (
        <div className="college-edit-page">
            <div className="page-header">
                <h1 className="page-title">{college?.college_name}</h1>
                <button onClick={handleFormSubmit} className="save-button">Save Changes</button>
            </div>

            {/* Section 1: College Details Form */}
            <form onSubmit={handleFormSubmit} className="edit-section">
                <div className="section-header">
                    <h2 className="section-title">College Details</h2>
                </div>
                <div className="details-form-grid">

                    {/* NEW: Custom Logo Uploader */}
                    <div className="form-group logo-uploader-container">
                        <label>COLLEGE LOGO</label>
                        <input
                            type="file"
                            accept="image/*"
                            ref={fileInputRef}
                            onChange={handleLogoChange}
                            style={{ display: 'none' }} // Hide the default file input
                        />
                        <div className="logo-preview-wrapper" onClick={() => fileInputRef.current.click()}>
                            <img
                                src={logoPreview || college?.college_logo} // Show preview OR original logo
                                alt="College Logo"
                                className="logo-preview-image"
                            />
                            <div className="logo-overlay">
                                <span>Change Logo</span>
                            </div>
                        </div>
                    </div>

                    {/* MODIFIED: Filter out college_logo from the dynamic map */}
                    {Object.entries(college || {})
                        .filter(([key]) => !['cid', 'created_at', 'college_logo'].includes(key))
                        .map(([key, value]) => (
                            <div className="form-group" key={key}>
                                <label htmlFor={key}>{key.replace(/_/g, ' ').toUpperCase()}</label>
                                {key === 'description' ? (
                                    <textarea id={key} name={key} value={value || ''} onChange={handleInputChange} />
                                ) : (
                                    <input type="text" id={key} name={key} value={value || ''} onChange={handleInputChange} />
                                )}
                            </div>
                        ))}
                </div>
            </form>


            {/* Section 2: NBA List */}
            <div className="edit-section">
                <div className="section-header">
                    <h2 className="section-title">NBA Accreditation</h2>
                    {/* MODIFICATION 1: Added "Add NBA" button */}
                    <button className="add-btn" onClick={() => handleAddItem('NBA')}>Add NBA</button>
                </div>
                <table className="data-table">
                    {/* MODIFICATION 2: Added "Actions" header */}
                    <thead><tr><th>Program Name</th><th>Start Date</th><th>End Date</th><th>Actions</th></tr></thead>
                    <tbody>
                        {relatedData.nbaList.map(item => (
                            <tr key={item.id}>
                                <td>{item.program_name}</td>
                                <td>{item.start_date}</td>
                                <td>{item.end_date}</td>
                                {/* MODIFICATION 2: Added "Remove" button in actions column */}
                                <td>
                                    <div className="action-buttons">
                                        <button onClick={() => handleRemoveItem('NBA', item.id)} className="action-btn remove-btn">Remove</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Section 3: College Courses */}
            {/* Section 3: College Courses */}
            <div className="edit-section">
                <div className="section-header">
                    <h2 className="section-title">Courses Offered</h2>
                    <button className="add-btn" onClick={() => handleAddItem('Course')}>Add Course</button>
                </div>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Course Name</th>
                            <th>Intake</th>
                            <th>Fees Details</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {relatedData.courses && relatedData.courses.map(course => (
                            // Use a unique key like course.ccid if available
                            <tr key={course.ccid || course.fees_details}>
                                {/* MODIFIED: Access the nested property here */}
                                <td>{course.course.course_name}</td>

                                <td>{course.intake}</td>
                                <td>{course.fees_details}</td>
                                <td>
                                    <div className="action-buttons">
                                        <button onClick={() => handleEditItem('Course', course.ccid)} className="action-btn edit-btn">Edit</button>
                                        <button onClick={() => handleRemoveItem('Course', course.ccid)} className="action-btn remove-btn">Remove</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Section 4: Departments */}
            <div className="edit-section">
                <div className="section-header">
                    <h2 className="section-title">Departments</h2>
                    {/* You can add a button here later if needed */}
                </div>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Department Name</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* Check if departments data exists before mapping */}
                        {relatedData.departments && relatedData.departments.map(dept => (
                            // MODIFIED: Use 'cdid' for the key, which comes from your API
                            <tr key={dept.cdid}>
                                {/* MODIFIED: Use 'department_name' to display the name */}
                                <td>{dept.department_name}</td>
                                <td>
                                    <div className="action-buttons">
                                        <button onClick={() => handleEditItem('Department', dept.cdid)} className="action-btn edit-btn">Edit</button>
                                        <button onClick={() => handleRemoveItem('Department', dept.cdid)} className="action-btn delete-btn">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Section 5: Leads */}
            <div className="edit-section">
                <div className="section-header"><h2 className="section-title">Lead Details</h2></div>
                <table className="data-table">
                    <thead><tr><th>Student Name</th><th>Phone</th><th>Email</th><th>Course Interested</th></tr></thead>
                    <tbody>
                        {relatedData.leads.map(lead => (
                            <tr key={lead.id}>
                                <td>{lead.name}</td>
                                <td>{lead.phone}</td>
                                <td>{lead.email}</td>
                                {/* MODIFICATION 3: Added cell for course_interested */}
                                <td>{lead.course_interested}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Section 6: Facilities */}
            <div className="edit-section">
                <div className="section-header"><h2 className="section-title">Facilities</h2></div>
                <table className="data-table">
                    <thead><tr><th>Facility Name</th><th>Actions</th></tr></thead>
                    <tbody>
                        {relatedData.facilities.map(facility => (
                            <tr key={facility.id}>
                                <td>{facility.name}</td>
                                <td><div className="action-buttons">
                                    <button onClick={() => handleEditItem('Facility', facility.id)} className="action-btn edit-btn">View</button>
                                    <button onClick={() => handleRemoveItem('Facility', facility.id)} className="action-btn remove-btn">Remove</button>
                                </div></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CollegeEdit;