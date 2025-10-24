import React, { useState, useEffect, useCallback, useRef } from 'react'; // NEW: Added useRef
import { useParams } from 'react-router-dom';
import { getCollegeById, getCollegeRelatedData, getCollegeCourses, getCollegeDepartments } from '../api/College'; // Adjust path
import { useNavigate } from 'react-router-dom';
import { updateCollege, getCollegeNbaPrograms } from '../api/College'; // NEW: Import your update function
import { deleteCollegeNbaProgram, deleteCollegeDepartment } from '../api/Department'; // NEW: Import delete function for NBA programs
import DepartmentForm from './component/DepartmentForm'; // 👈 1. IMPORT the new department form
import NbaProgramForm from './component/NbaProgramForm'; // NEW: Import the NBA form component
import { deleteCollegeCourse } from '../api/CollegeCourse'; // NEW: Import delete function for courses
import { getCollegeMembers, deleteCollegeMember,  } from '../api/Member';
import MemberForm from './component/MemberForm';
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

    // --- STATE MANAGEMENT ---
    const [college, setCollege] = useState(null);
    const [relatedData, setRelatedData] = useState({
        nbaList: [], courses: [], departments: [], leads: [], facilities: [], members: [] // Added members
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Modal States
    const [isNbaModalOpen, setIsNbaModalOpen] = useState(false);
    const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
    const [editingDept, setEditingDept] = useState(null);
    const [isMemberModalOpen, setIsMemberModalOpen] = useState(false); // New state for Member modal
    const [editingMember, setEditingMember] = useState(null); // New state for Member editing

    // File Upload States
    const [logoFile, setLogoFile] = useState(null);
    const [logoPreview, setLogoPreview] = useState('');
    const fileInputRef = useRef(null);

    // --- DATA FETCHING ---
    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setLoading(true);
                const [
                    collegeDetails, collegeCourses, collegeDepartments, 
                    collegeRelatedData, collegeNbaList, collegeMembers // Added collegeMembers
                ] = await Promise.all([
                    getCollegeById(cid),
                    getCollegeCourses(cid),
                    getCollegeDepartments(cid),
                    getCollegeRelatedData(cid),
                    getCollegeNbaPrograms(cid),
                    getCollegeMembers(cid) // Fetch Members
                ]);

                setCollege(collegeDetails);
                setRelatedData({
                    ...collegeRelatedData,
                    courses: collegeCourses || [],
                    departments: collegeDepartments || [],
                    nbaList: collegeNbaList || [],
                    members: collegeMembers || [] // Set Members data
                });
            } catch (err) {
                console.error("Error fetching college data:", err);
                setError('Failed to fetch college data. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        fetchAllData();
    }, [cid]);

    // --- EVENT HANDLERS ---

    // Handler for main college form inputs
    const handleInputChange = useCallback((e) => {
        const { name, value } = e.target;
        setCollege(prev => ({ ...prev, [name]: value }));
    }, []);

    // Handler for logo file selection
    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setLogoFile(file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

    // Handler for submitting the main college details form
    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        for (const key in college) {
            if (key !== 'college_logo' && college[key] !== null) {
                formData.append(key, college[key]);
            }
        }
        if (logoFile) {
            formData.append('college_logo', logoFile);
        }
        try {
            await updateCollege(cid, formData);
            alert("College data updated successfully!");
        } catch (err) {
            console.error("Failed to update college:", err);
            alert("An error occurred while updating.");
        }
    };

    // Handlers for "Add" buttons
    const handleAddItem = (type) => {
        if (type === "Course") navigate(`/admin/college-course/${cid}`);
        else if (type === "NBA") setIsNbaModalOpen(true);
        else if (type === "Department") {
            setEditingDept(null);
            setIsDeptModalOpen(true);
        } else if (type === "Member") { // Handle Add Member
            setEditingMember(null);
            setIsMemberModalOpen(true);
        }
    };

    // Handlers for "Edit" buttons
    const handleEditItem = (type, item) => {
        if (type === 'Course') navigate(`/admin/edit-college/${cid}/course/${item.ccid}`);
        else if (type === 'Department') {
            setEditingDept(item);
            setIsDeptModalOpen(true);
        } else if (type === 'Member') { // Handle Edit Member
            setEditingMember(item);
            setIsMemberModalOpen(true);
        } else {
            alert(`Editing ${type} with ID: ${item.id || item.cdid}`);
        }
    };

    // Handler for all "Remove" buttons
    const handleRemoveItem = async (type, itemId) => {
        if (!window.confirm(`Are you sure you want to remove this ${type}?`)) return;
        try {
            if (type === 'Course') {
                await deleteCollegeCourse(itemId);
                setRelatedData(prev => ({ ...prev, courses: prev.courses.filter(c => c.ccid !== itemId) }));
            } else if (type === 'NBA') {
                await deleteCollegeNbaProgram(itemId);
                setRelatedData(prev => ({ ...prev, nbaList: prev.nbaList.filter(item => item.cnid !== itemId) }));
            } else if (type === 'Department') {
                await deleteCollegeDepartment(itemId);
                setRelatedData(prev => ({ ...prev, departments: prev.departments.filter(d => d.cdid !== itemId) }));
            } else if (type === 'Member') { // Handle Remove Member
                await deleteCollegeMember(itemId);
                setRelatedData(prev => ({ ...prev, members: prev.members.filter(m => m.id !== itemId) }));
            }
            alert(`${type} removed successfully!`);
        } catch (err) {
            console.error(`Failed to remove ${type}:`, err);
            alert(`An error occurred while removing the ${type}.`);
        }
    };

    // Save handlers for modals
    const handleNbaSave = (newNbaProgram) => {
        setRelatedData(prev => ({ ...prev, nbaList: [...prev.nbaList, newNbaProgram] }));
        setIsNbaModalOpen(false);
    };
    const handleDeptSave = (savedDept) => {
        const exists = relatedData.departments.some(d => d.cdid === savedDept.cdid);
        if (exists) {
            setRelatedData(prev => ({ ...prev, departments: prev.departments.map(d => d.cdid === savedDept.cdid ? savedDept : d) }));
        } else {
            setRelatedData(prev => ({ ...prev, departments: [...prev.departments, savedDept] }));
        }
        setIsDeptModalOpen(false);
    };
    const handleMemberSave = (savedMemberResponse) => { // Rename parameter for clarity
    // Check if the API response structure includes a 'data' property
    const newMember = savedMemberResponse.data ? savedMemberResponse.data : savedMemberResponse;

    const exists = relatedData.members.some(m => m.id === newMember.id);
    
    if (exists) {
        // Update existing member in the list
        setRelatedData(prev => ({ 
            ...prev, 
            members: prev.members.map(m => m.id === newMember.id ? newMember : m) 
        }));
    } else {
        // Add the NEW member data (extracted from response) to the list
        setRelatedData(prev => ({ 
            ...prev, 
            members: [...prev.members, newMember] // Use the extracted 'newMember'
        }));
    }
    setIsMemberModalOpen(false);
};
    // --- RENDER LOGIC ---
    if (loading) return <Spinner />;
    if (error) return <div className="error-message">{error}</div>;

    return (
        <div className="college-edit-page">
            <div className="page-header-edit">
                <h1 className="page-title-edit">{college?.college_name}</h1>
                <button onClick={handleFormSubmit} className="save-button-edit">Save Changes</button>
            </div>

            {/* Section 1: College Details Form */}
            <form onSubmit={handleFormSubmit} className="edit-section">
                <div className="section-header-edit">
                    <h2 className="section-title-edit">College Details</h2>
                </div>
                <div className="details-form-grid-edit">

                    {/* NEW: Custom Logo Uploader */}
                    <div className="form-group-edit logo-uploader-container">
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
                        .filter(([key]) => !['cid', 'created_at', 'college_logo', 'college_detail', 'avg_rating'].includes(key))
                        .map(([key, value]) => (
                            <div className="form-group-edit" key={key}>
                                <label htmlFor={key}>{key.replace(/_/g, ' ').toUpperCase()}</label>
                                {key === 'description' ? (
                                    <textarea id={key} name={key} value={value || ''} onChange={handleInputChange} />
                                ) : (
                                    <input type="text" id={key} name={key} value={value || ''} onChange={handleInputChange} style={{ padding: "12px" }} />
                                )}
                            </div>
                        ))}
                </div>
            </form>


            {/* Section 2: NBA List */}
            <div className="edit-section">
                <div className="section-header-edit">
                    <h2 className="section-title-edit">NBA Accreditation</h2>
                    {/* MODIFICATION 1: Added "Add NBA" button */}
                    <button className="add-btn-edit" onClick={() => handleAddItem('NBA')}>Add NBA</button>
                </div>
                {/* <table className="data-table-edit"> */}
                {/* MODIFICATION 2: Added "Actions" header */}
                {/* <thead><tr><th>Program Name</th><th>Start Date</th><th>End Date</th><th>Actions</th></tr></thead> */}
                <table className="data-table-edit">
                    <thead><tr><th>Program Name</th><th>Start Date</th><th>End Date</th><th>Actions</th></tr></thead>
                    <tbody>
                        {/* UPDATED: Now maps over the nbaList from state */}
                        {relatedData.nbaList.map(item => (
                            <tr key={item.cnid}> {/* Use a unique key like 'cnid' */}
                                <td>{item.program_name}</td>
                                <td>{new Date(item.start_date).toLocaleDateString()}</td>
                                <td>{new Date(item.end_date).toLocaleDateString()}</td>
                                <td>
                                    <div className="action-buttons-edit">
                                        <button onClick={() => handleRemoveItem('NBA', item.cnid)} className="action-btn-edit remove-btn-edit">Remove</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>
            {isNbaModalOpen && (
                <NbaProgramForm
                    collegeId={cid}
                    onSave={handleNbaSave}
                    onClose={() => setIsNbaModalOpen(false)}
                />
            )}

            {/* Section 3: College Courses */}
            {/* Section 3: College Courses */}
            <div className="edit-section">
                <div className="section-header-edit">
                    <h2 className="section-title-edit">Courses Offered</h2>
                    <button className="add-btn-edit" onClick={() => handleAddItem('Course')}>Add Course</button>
                </div>
                <table className="data-table-edit">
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
                                    <div className="action-buttons-edit">
                                        <button onClick={() => handleEditItem('Course', course.ccid)} className="action-btn-edit edit-btn-edit">Edit</button>
                                        <button onClick={() => handleRemoveItem('Course', course.ccid)} className="action-btn-edit remove-btn-edit">Remove</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Section 4: Departments */}
            <div className="edit-section">
                <div className="section-header-edit">
                    <h2 className="section-title-edit">Departments</h2>
                    {/* You can add a button here later if needed */}
                    <button className="add-btn-edit" onClick={() => handleAddItem('Department')}>
                        Add Department
                    </button>
                </div>
                <table className="data-table-edit">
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
                                    <div className="action-buttons-edit">
                                        <button onClick={() => handleEditItem('Department', dept)} className="action-btn-edit edit-btn-edit">Edit</button>
                                        <button onClick={() => handleRemoveItem('Department', dept.cdid)} className="action-btn-edit delete-btn-edit">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {isDeptModalOpen && (
                <DepartmentForm
                    collegeId={cid}
                    existingDepartment={editingDept}
                    onSave={handleDeptSave}
                    onClose={() => setIsDeptModalOpen(false)}
                />
            )}
            <div className="edit-section">
                <div className="section-header-edit">
                    <h2 className="section-title-edit">College Members</h2>
                    <button className="add-btn-edit" onClick={() => handleAddItem('Member')}>Add Member</button>
                </div>
                <table className="data-table-edit">
                    <thead><tr><th>Name</th><th>Designation</th><th>Actions</th></tr></thead>
                    <tbody>
                        {relatedData.members && relatedData.members.map(member => (
                            <tr key={member.id}>
                                <td>{member.name}</td>
                                <td>{member.designation}</td>
                                <td>
                                    <div className="action-buttons-edit">
                                        <button onClick={() => handleEditItem('Member', member)} className="action-btn-edit edit-btn-edit">Edit</button>
                                        <button onClick={() => handleRemoveItem('Member', member.id)} className="action-btn-edit remove-btn-edit">Remove</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {isMemberModalOpen && (
                <MemberForm 
                    collegeId={cid}
                    existingMember={editingMember}
                    onSave={handleMemberSave}
                    onClose={() => setIsMemberModalOpen(false)}
                />
            )}

            {/* Section 5: Leads */}
            <div className="edit-section">
                <div className="section-header-edit"><h2 className="section-title-edit">Lead Details</h2></div>
                <table className="data-table-edit">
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
                <div className="section-header-edit"><h2 className="section-title-edit">Facilities</h2></div>
                <table className="data-table-edit">
                    <thead><tr><th>Facility Name</th><th>Actions</th></tr></thead>
                    <tbody>
                        {relatedData.facilities.map(facility => (
                            <tr key={facility.id}>
                                <td>{facility.name}</td>
                                <td><div className="action-buttons-edit">
                                    <button onClick={() => handleEditItem('Facility', facility.id)} className="action-btn-edit edit-btn-edit">View</button>
                                    <button onClick={() => handleRemoveItem('Facility', facility.id)} className="action-btn-edit remove-btn-edit">Remove</button>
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