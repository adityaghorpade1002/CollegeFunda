import React, { useState } from 'react';
import { Plus, Trash2, UserPlus, XCircle } from 'lucide-react';

// Reusable Input Component
const FormInput = ({ label, name, ...props }) => (
    <div>
        <label htmlFor={name} className="form-label">{label}</label>
        <input id={name} name={name} {...props} className="form-input" />
    </div>
);

const Step2_Academics = ({ collegeId }) => {
    const [nbaPrograms, setNbaPrograms] = useState([]);
    const [departments, setDepartments] = useState([]);
    
    // State to manage which department's "Add Faculty" form is open
    const [addingFacultyTo, setAddingFacultyTo] = useState(null); 
    const [newFaculty, setNewFaculty] = useState({ fname: '', designation: '', course: '', img: null });

    // --- Handlers for NBA Programs ---
    const addNbaProgram = () => {
        setNbaPrograms(prev => [...prev, { programName: '', status: 'Provisional Accreditation', validity: '' }]);
    };
    const handleNbaChange = (index, e) => {
        const { name, value } = e.target;
        const updatedPrograms = [...nbaPrograms];
        updatedPrograms[index][name] = value;
        setNbaPrograms(updatedPrograms);
    };
    const handleSaveNbaProgram = (index) => {
        const programData = nbaPrograms[index];
        console.log(`Saving NBA Program for College ID ${collegeId}:`, programData);
        alert(`Saved: ${programData.programName}`);
    };

    // --- Handlers for Departments ---
    const addDepartment = () => {
        const deptName = prompt("Enter department name:");
        if (deptName) {
            console.log(`Saving Department for College ID ${collegeId}:`, deptName);
            setDepartments(prev => [...prev, { name: deptName, faculties: [] }]);
        }
    };

    // --- Handlers for Faculties ---
    const handleAddFacultyClick = (deptIndex) => {
        setAddingFacultyTo(deptIndex); // Open the form for the specific department
    };

    const handleCancelAddFaculty = () => {
        setAddingFacultyTo(null); // Close the form
        setNewFaculty({ fname: '', designation: '', course: '', img: null }); // Reset form fields
    };

    const handleNewFacultyChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'img' && files[0]) {
            setNewFaculty(prev => ({ ...prev, img: files[0] }));
        } else {
            setNewFaculty(prev => ({ ...prev, [name]: value }));
        }
    };
    
    const handleSaveFaculty = (deptIndex) => {
        if (!newFaculty.fname || !newFaculty.designation || !newFaculty.course) {
            alert("Please fill out all faculty details.");
            return;
        }
        // This would be an API call in a real app
        console.log(`Adding Faculty to Dept ${departments[deptIndex].name}:`, newFaculty);
        
        const updatedDepartments = [...departments];
        updatedDepartments[deptIndex].faculties.push(newFaculty);
        setDepartments(updatedDepartments);
        
        handleCancelAddFaculty(); // Close and reset the form
    };


    return (
        <>
            <h3 className="form-section-header">NBA Accreditation</h3>
            {nbaPrograms.map((program, index) => (
                <div key={index} className="form-input-grid" style={{border: '1px solid #e5e7eb', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem', gridTemplateColumns: '3fr 2fr 2fr 1fr'}}>
                    <FormInput label="Program Name" name="programName" value={program.programName} onChange={(e) => handleNbaChange(index, e)} />
                    <div>
                        <label className="form-label">Status</label>
                        <select name="status" value={program.status} onChange={(e) => handleNbaChange(index, e)} className="form-select">
                            <option>Provisional Accreditation</option>
                            <option>Full Accreditation</option>
                        </select>
                    </div>
                    <FormInput label="Validity Date" name="validity" type="date" value={program.validity} onChange={(e) => handleNbaChange(index, e)} />
                    <button type="button" onClick={() => handleSaveNbaProgram(index)} className="submit-button" style={{alignSelf: 'end', height: '2.5rem', backgroundColor: '#16a34a'}}>Save</button>
                </div>
            ))}
            <button type="button" onClick={addNbaProgram} className="submit-button" style={{backgroundColor: '#3b82f6', display: 'inline-flex', alignItems: 'center'}}>
                <Plus size={20} style={{marginRight: '0.5rem'}}/> Add NBA Program
            </button>

            <h3 className="form-section-header" style={{marginTop: '2rem'}}>Departments & Faculties</h3>
            {departments.map((dept, index) => (
                <div key={index} style={{border: '1px solid #e5e7eb', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <p style={{fontWeight: '600', fontSize: '1.1rem'}}>{dept.name}</p>
                        <button type="button" onClick={() => handleAddFacultyClick(index)} className="submit-button" style={{backgroundColor: '#3b82f6', padding: '0.5rem 1rem'}}>
                            <UserPlus size={16} style={{marginRight: '0.5rem'}}/> Add Faculty
                        </button>
                    </div>
                    
                    {/* Display existing faculties for this department */}
                    {dept.faculties.length > 0 && (
                        <ul style={{listStyle: 'disc', marginLeft: '2rem', marginTop: '1rem'}}>
                            {dept.faculties.map((faculty, fIndex) => <li key={fIndex}>{faculty.fname} ({faculty.designation})</li>)}
                        </ul>
                    )}

                    {/* Inline form to add a new faculty, shown only for the selected department */}
                    {addingFacultyTo === index && (
                        <div style={{borderTop: '1px dashed #ccc', marginTop: '1rem', paddingTop: '1rem'}}>
                            <div className="form-input-grid" style={{gridTemplateColumns: '1fr 1fr'}}>
                                <FormInput label="Faculty Name" name="fname" value={newFaculty.fname} onChange={handleNewFacultyChange} />
                                <FormInput label="Designation" name="designation" value={newFaculty.designation} onChange={handleNewFacultyChange} />
                            </div>
                            <div className="form-input-grid" style={{gridTemplateColumns: '1fr 1fr'}}>
                                <FormInput label="Course Taught" name="course" value={newFaculty.course} onChange={handleNewFacultyChange} />
                                <FormInput label="Faculty Image" name="img" type="file" onChange={handleNewFacultyChange} accept="image/*" />
                            </div>
                            <div style={{marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem'}}>
                                <button type="button" onClick={handleCancelAddFaculty} className="submit-button" style={{backgroundColor: '#6b7280'}}>Cancel</button>
                                <button type="button" onClick={() => handleSaveFaculty(index)} className="submit-button" style={{backgroundColor: '#16a34a'}}>Save Faculty</button>
                            </div>
                        </div>
                    )}
                </div>
            ))}
            <button type="button" onClick={addDepartment} className="submit-button" style={{backgroundColor: '#3b82f6', display: 'inline-flex', alignItems: 'center'}}>
                <Plus size={20} style={{marginRight: '0.5rem'}}/> Add Department
            </button>
        </>
    );
};

export default Step2_Academics;
