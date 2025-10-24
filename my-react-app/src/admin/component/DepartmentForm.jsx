// src/components/DepartmentForm.jsx

import React, { useState, useEffect } from 'react';
import { 
    createDepartment, 
    updateCollegeDepartment,
    getFacultiesByDepartment,
    createCollegeFaculty,
    linkDepartmentFaculty,
    removeFacultyFromDepartment
} from '../../api/Department';
import { Trash2 } from 'lucide-react';
import './DepartmentForm.css'; // Assume we have some CSS for styling

const DepartmentForm = ({ collegeId, existingDepartment, onSave, onClose }) => {
    // State for department name
    const [name, setName] = useState('');

    // State for managing the list of faculties
    const [faculties, setFaculties] = useState([]);
    
    // State for the "add new faculty" sub-form
    const [newFaculty, setNewFaculty] = useState({ 
        name: '', 
        designation: '', 
        specialist: '', 
        description: '', 
        experience: '', 
        image: null 
    });


    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // Fetch department details and its faculties when the modal opens for editing
    useEffect(() => {
        if (existingDepartment) {
            setName(existingDepartment.department_name);
            
            const fetchFaculties = async () => {
                setIsLoading(true);
                try {
                    const data = await getFacultiesByDepartment(existingDepartment.cdid);
                    setFaculties(data);
                } catch (error) {
                    console.error("Failed to fetch faculties", error);
                } finally {
                    setIsLoading(false);
                }
            };
            fetchFaculties();
        }
    }, [existingDepartment]);

    // Handler for the main "Save" button (updates department name)
    const handleDeptNameSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            let savedDept;
            if (existingDepartment) {
                savedDept = await updateCollegeDepartment(existingDepartment.cdid, { department_name: name });
            } else {
                savedDept = await createDepartment({ cid: collegeId, department_name: name });
            }
            onSave(savedDept);
        } catch (err) {
            alert('Failed to save department name.');
        } finally {
            setIsSaving(false);
        }
    };

    // --- Faculty Handlers ---
    const handleNewFacultyChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'image' && files[0]) {
            setNewFaculty(prev => ({ ...prev, image: files[0] }));
        } else {
            setNewFaculty(prev => ({ ...prev, [name]: value }));
        }
    };
    
    const handleAddNewFaculty = async () => {
        if (!newFaculty.name || !newFaculty.designation) return alert('Faculty name and designation are required.');

        try {
            // UPDATED: Pass description and experience to the API call
            const createdFaculty = await createCollegeFaculty({
                name: newFaculty.name,
                specialist: newFaculty.specialist,
                description: newFaculty.description,
                experience: newFaculty.experience ? Number(newFaculty.experience) : null,
                image: newFaculty.image
            });
            
            const linkData = await linkDepartmentFaculty({
                cfid: createdFaculty.cfid,
                cdid: existingDepartment.cdid,
                designation: newFaculty.designation
            });

            const newFacultyForList = {
                dfid: linkData.dfid,
                designation: linkData.designation,
                college_faculties: createdFaculty
            };

            setFaculties(prev => [...prev, newFacultyForList]);
            // UPDATED: Reset all fields in the form
            setNewFaculty({ name: '', designation: '', specialist: '', description: '', experience: '', image: null }); 
        } catch (error) {
            alert('Failed to add new faculty.');
            console.error(error);
        }
    };


    const handleRemoveFaculty = async (dfid) => {
        if (!window.confirm('Are you sure you want to remove this faculty from the department?')) return;
        try {
            await removeFacultyFromDepartment(dfid);
            setFaculties(prev => prev.filter(f => f.dfid !== dfid));
        } catch (error) {
            alert('Failed to remove faculty.');
            console.error(error);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <form onSubmit={handleDeptNameSubmit}>
                    <h2>{existingDepartment ? 'Edit' : 'Add'} Department</h2>
                    
                    <div className="form-group-edit">
                        <label>Department Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>

                    {existingDepartment && (
                        <fieldset className="sub-section">
                            <legend>Faculties</legend>
                            {isLoading ? <p>Loading faculties...</p> : (
                                <ul>
                                    {faculties.map(f => (
                                        <li key={f.dfid}>
                                            <span>{f.college_faculties.name} ({f.designation})</span>
                                            <button type="button" onClick={() => handleRemoveFaculty(f.dfid)} className="remove-faculty-btn">
                                                <Trash2 size={16} />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            <div className="add-faculty-form">
                                <h5>Add New Faculty</h5>
                                <input type="text" name="name" value={newFaculty.name} onChange={handleNewFacultyChange} placeholder="Faculty Name" />
                                <input type="text" name="designation" value={newFaculty.designation} onChange={handleNewFacultyChange} placeholder="Designation" />
                                <input type="text" name="specialist" value={newFaculty.specialist} onChange={handleNewFacultyChange} placeholder="Specialist Area" />
                                
                                {/* ADDED: Description and Experience fields */}
                                <input type="text" name="description" value={newFaculty.description} onChange={handleNewFacultyChange} placeholder="Description" />
                                <input type="number" name="experience" value={newFaculty.experience} onChange={handleNewFacultyChange} placeholder="Experience (years)" min="0" />

                                <input type="file" name="image" onChange={handleNewFacultyChange} />
                                <button type="button" onClick={handleAddNewFaculty} className="add-btn-edit">Add Faculty</button>
                            </div>
                        </fieldset>
                    )}

                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="cancel-btn-edit">Cancel</button>
                        <button type="submit" className="save-button-edit" disabled={isSaving}>
                            {isSaving ? 'Saving...' : 'Save Department Name'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DepartmentForm;