import React, { useState } from 'react';
import { Plus, UserPlus, Trash2 } from 'lucide-react';

// API Imports
import { 
    createDepartment, 
    createCollegeFaculty, 
    linkDepartmentFaculty, 
    createNbaProgram 
} from '../api/Department';
import { createGalleryWithImages ,createFacility , createCollegeMember } from '../api/Gallery';


// Reusable Input Component
const FormInput = ({ label, name, ...props }) => (
    <div>
        <label htmlFor={name} className="form-label">{label}</label>
        <input id={name} name={name} {...props} className="form-input" />
    </div>
);

const Step2_Academics = ({ collegeId }) => {
    // --- STATE MANAGEMENT ---

    // State for NBA Programs
    const [nbaPrograms, setNbaPrograms] = useState([]);

    // State for Departments & Faculties
    const [departments, setDepartments] = useState([]);
    const [newDept, setNewDept] = useState({ department_name: '' });
    const [savingDept, setSavingDept] = useState(false);
    const [addingFacultyTo, setAddingFacultyTo] = useState(null); 
    const [newFaculty, setNewFaculty] = useState({ 
        fname: '', 
        designation: '', 
        course: '', 
        img: null, 
        description: '', 
        experience: '' 
    });

    // State for Campus Gallery
    const [galleryName, setGalleryName] = useState('');
    const [galleryFiles, setGalleryFiles] = useState([]);
    const [gallerySaving, setGallerySaving] = useState(false);
    
    // State for College Facilities
    const [facilities, setFacilities] = useState([]);
    const [savingFacility, setSavingFacility] = useState(null); // Tracks saving status by index

    // State for College Members
    const [members, setMembers] = useState([]);

    // --- HANDLER FUNCTIONS ---

    // Handlers for NBA Programs
    const addNbaProgram = () => {
        setNbaPrograms(prev => [...prev, { 
            cnid: null, 
            programName: '', 
            status: 'Provisional Accreditation', 
            startDate: '', 
            validity: ''
        }]);
    };
    
    const handleNbaChange = (index, e) => {
        const { name, value } = e.target;
        const updatedPrograms = [...nbaPrograms];
        updatedPrograms[index][name] = value;
        setNbaPrograms(updatedPrograms);
    };

    const handleSaveNbaProgram = async (index) => {
        const programData = nbaPrograms[index];
        try {
            const payload = {
                cid: collegeId,
                program_name: programData.programName,
                status: programData.status,
                start_date: programData.startDate,
                end_date: programData.validity
            };
            const savedProgram = await createNbaProgram(payload);
            const updatedPrograms = [...nbaPrograms];
            updatedPrograms[index] = { ...updatedPrograms[index], ...savedProgram };
            setNbaPrograms(updatedPrograms);
            alert(`Saved: ${savedProgram.program_name}`);
        } catch (e) {
            console.error("Failed to save NBA program:", e);
            alert(e.message || 'An error occurred while saving the program.');
        }
    };

    // Handlers for Departments
    const handleCreateDepartment = async () => {
        if (!newDept.department_name.trim()) return alert('Please enter department name');
        try {
            setSavingDept(true);
            const newDepartmentData = await createDepartment({ cid: collegeId, department_name: newDept.department_name.trim() });
            if (newDepartmentData && newDepartmentData.cdid) {
                setDepartments(prev => [...prev, { 
                    cdid: newDepartmentData.cdid, 
                    name: newDepartmentData.department_name, 
                    faculties: [] 
                }]);
                setNewDept({ department_name: '' });
            } else {
                throw new Error("Failed to get department ID from server response.");
            }
        } catch (e) {
            alert(e.message || 'Failed to create department');
        } finally {
            setSavingDept(false);
        }
    };

    // Handlers for Faculties
    const handleAddFacultyClick = (deptId) => setAddingFacultyTo(deptId);
    const handleCancelAddFaculty = () => {
        setAddingFacultyTo(null);
        setNewFaculty({ fname: '', designation: '', course: '', img: null, description: '', experience: '' });
    };
    const handleNewFacultyChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'img' && files[0]) {
            setNewFaculty(prev => ({ ...prev, img: files[0] }));
        } else {
            setNewFaculty(prev => ({ ...prev, [name]: value }));
        }
    };
    const handleSaveFaculty = async (deptId) => {
        if (!newFaculty.fname || !newFaculty.designation) return alert('Please fill out faculty name and designation.');
        const deptIndex = departments.findIndex(d => d.cdid === deptId);
        if (deptIndex === -1) return alert('Error: Could not find the department to save to.');
        try {
            const facultyRes = await createCollegeFaculty({
                name: newFaculty.fname, image: newFaculty.img || '', specialist: newFaculty.course || '',
                description: newFaculty.description || '', experience: newFaculty.experience ? Number(newFaculty.experience) : null,
            });
            const cfid = facultyRes?.cfid || facultyRes?.data?.cfid || facultyRes?.id;
            if (!cfid) throw new Error('Failed to create faculty');
            await linkDepartmentFaculty({ cfid, cdid: deptId, designation: newFaculty.designation });
            const updatedDepartments = [...departments];
            updatedDepartments[deptIndex].faculties.push({ ...newFaculty, cfid });
            setDepartments(updatedDepartments);
            handleCancelAddFaculty();
        } catch (e) {
            alert(e.message || 'Failed to save faculty');
        }
    };

    // Handler for Campus Gallery
    const handleSaveGallery = async () => {
        if (!galleryName.trim()) return alert('Please enter a gallery name.');
        if (galleryFiles.length === 0) return alert('Please select one or more images for the gallery.');
        try {
            setGallerySaving(true);
            await createGalleryWithImages({
                cid: collegeId, gallery_name: galleryName.trim(), images: galleryFiles,
            });
            alert(`Gallery '${galleryName.trim()}' saved successfully!`);
            setGalleryName('');
            setGalleryFiles([]);
            document.getElementById('gallery-file-input').value = "";
        } catch (e) {
            alert(e.message || 'Failed to save gallery.');
        } finally {
            setGallerySaving(false);
        }
    };

    // Handlers for College Facilities
    const addFacility = () => {
        setFacilities(prev => [...prev, {
            tempId: Date.now(), title: '', description: '', category: '', images: null, details: [{ heading: '', content: '' }]
        }]);
    };
    const handleFacilityChange = (index, e) => {
        const { name, value } = e.target;
        const updatedFacilities = [...facilities];
        updatedFacilities[index][name] = value;
        setFacilities(updatedFacilities);
    };
    const handleFacilityImageChange = (index, e) => {
        const updatedFacilities = [...facilities];
        updatedFacilities[index].images = e.target.files ? e.target.files[0] : null;
        setFacilities(updatedFacilities);
    };
    const addFacilityDetail = (facilityIndex) => {
        const updatedFacilities = [...facilities];
        updatedFacilities[facilityIndex].details.push({ heading: '', content: '' });
        setFacilities(updatedFacilities);
    };
    const handleFacilityDetailChange = (facilityIndex, detailIndex, e) => {
        const { name, value } = e.target;
        const updatedFacilities = [...facilities];
        updatedFacilities[facilityIndex].details[detailIndex][name] = value;
        setFacilities(updatedFacilities);
    };
    const removeFacilityDetail = (facilityIndex, detailIndex) => {
        const updatedFacilities = [...facilities];
        if (updatedFacilities[facilityIndex].details.length > 1) {
            updatedFacilities[facilityIndex].details.splice(detailIndex, 1);
            setFacilities(updatedFacilities);
        } else {
            alert("Each facility must have at least one detail item.");
        }
    };
    const handleSaveFacility = async (index) => {
        const facilityData = facilities[index];
        if (!facilityData.title || !facilityData.category) return alert('Please fill out at least the Title and Category for the facility.');
        try {
            setSavingFacility(index);
            await createFacility({ cid: collegeId, ...facilityData });
            alert(`Facility '${facilityData.title}' saved successfully!`);
            setFacilities(prev => prev.filter((_, i) => i !== index));
        } catch (e) {
            alert(e.message || 'Failed to save facility.');
        } finally {
            setSavingFacility(null);
        }
    };

    // Handlers for College Members
    const addMember = () => {
        setMembers(prev => [...prev, {
            id: null, name: '', designation: '', image: null, description: '',
        }]);
    };
    const handleMemberChange = (index, e) => {
        const { name, value } = e.target;
        const updatedMembers = [...members];
        updatedMembers[index][name] = value;
        setMembers(updatedMembers);
    };
    const handleMemberImageChange = (index, e) => {
        const updatedMembers = [...members];
        updatedMembers[index].image = e.target.files ? e.target.files[0] : null;
        setMembers(updatedMembers);
    };
    const handleSaveMember = async (index) => {
        const memberData = members[index];
        if (!memberData.name || !memberData.designation) return alert('Please fill out member name and designation.');
        try {
            const savedMember = await createCollegeMember({ cid: collegeId, ...memberData });
            const updatedMembers = [...members];
            updatedMembers[index] = { ...updatedMembers[index], ...savedMember };
            setMembers(updatedMembers);
            // alert(`Member '${savedMember.name}' saved successfully!`);
        } catch (e) {
            alert(e.message || 'Failed to save member.');
        }
    };

    return (
        <>
            {/* --- NBA Accreditation Section --- */}
            <h3 className="form-section-header">NBA Accreditation</h3>
            {nbaPrograms.map((program, index) => (
                <div key={program.cnid || index} className="form-input-grid" style={{border: '1px solid #e5e7eb', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem', gridTemplateColumns: '3fr 2fr 2fr 2fr 1fr'}}>
                    <FormInput label="Program Name" name="programName" value={program.programName} onChange={(e) => handleNbaChange(index, e)} />
                    <div>
                        <label className="form-label">Status</label>
                        <select name="status" value={program.status} onChange={(e) => handleNbaChange(index, e)} className="form-select">
                            <option>Provisional Accreditation</option>
                            <option>Full Accreditation</option>
                        </select>
                    </div>
                    <FormInput label="Start Date" name="startDate" type="date" value={program.startDate} onChange={(e) => handleNbaChange(index, e)} />
                    <FormInput label="Validity Date" name="validity" type="date" value={program.validity} onChange={(e) => handleNbaChange(index, e)} />
                    <button type="button" onClick={() => handleSaveNbaProgram(index)} className="submit-button" style={{alignSelf: 'end', height: '2.5rem', backgroundColor: program.cnid ? '#6b7280' : '#16a34a', cursor: program.cnid ? 'not-allowed' : 'pointer'}} disabled={!!program.cnid}>
                        {program.cnid ? 'Saved' : 'Save'}
                    </button>
                </div>
            ))}
            <button type="button" onClick={addNbaProgram} className="submit-button" style={{backgroundColor: '#3b82f6', display: 'inline-flex', alignItems: 'center'}}>
                <Plus size={20} style={{marginRight: '0.5rem'}}/> Add NBA Program
            </button>

            {/* --- Departments & Faculties Section --- */}
            <h3 className="form-section-header" style={{marginTop: '2rem'}}>Departments & Faculties</h3>
            <div className="form-input-grid" style={{gridTemplateColumns: '2fr 1fr', marginBottom: '1.5rem'}}>
                <FormInput label="New Department Name" name="department_name" placeholder="e.g., Mechanical Engineering" value={newDept.department_name} onChange={(e) => setNewDept({ department_name: e.target.value })} />
                <button type="button" onClick={handleCreateDepartment} className="submit-button" style={{alignSelf: 'end', height: '2.5rem'}} disabled={savingDept}>
                    {savingDept ? 'Saving...' : 'Save Department'}
                </button>
            </div>
            {departments.map((dept) => (
                <div key={dept.cdid} style={{border: '1px solid #e5e7eb', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <p style={{fontWeight: '600', fontSize: '1.1rem'}}>{dept.name}</p>
                        <button type="button" onClick={() => handleAddFacultyClick(dept.cdid)} className="submit-button" style={{backgroundColor: '#3b82f6', padding: '0.5rem 1rem'}}>
                            <UserPlus size={16} style={{marginRight: '0.5rem'}}/> Add Faculty
                        </button>
                    </div>
                    {dept.faculties.length > 0 && <ul style={{listStyle: 'disc', marginLeft: '2rem', marginTop: '1rem'}}>{dept.faculties.map((faculty, fIndex) => <li key={fIndex}>{faculty.fname} ({faculty.designation})</li>)}</ul>}
                    {addingFacultyTo === dept.cdid && (
                        <div style={{borderTop: '1px dashed #ccc', marginTop: '1rem', paddingTop: '1rem'}}>
                            <div className="form-input-grid" style={{gridTemplateColumns: '1fr 1fr'}}><FormInput label="Faculty Name" name="fname" value={newFaculty.fname} onChange={handleNewFacultyChange} /><FormInput label="Designation" name="designation" value={newFaculty.designation} onChange={handleNewFacultyChange} /></div>
                            <div className="form-input-grid" style={{gridTemplateColumns: '1fr 1fr'}}><FormInput label="Specialist / Course Taught" name="course" value={newFaculty.course} onChange={handleNewFacultyChange} /><FormInput label="Experience (Years)" name="experience" type="number" value={newFaculty.experience} onChange={handleNewFacultyChange} /></div>
                            <div className="form-input-grid" style={{gridTemplateColumns: '1fr 1fr'}}><FormInput label="Description" name="description" value={newFaculty.description} onChange={handleNewFacultyChange} /><FormInput label="Faculty Image" name="img" type="file" onChange={handleNewFacultyChange} accept="image/*" /></div>
                            <div style={{marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem'}}><button type="button" onClick={handleCancelAddFaculty} className="submit-button" style={{backgroundColor: '#6b7280'}}>Cancel</button><button type="button" onClick={() => handleSaveFaculty(dept.cdid)} className="submit-button" style={{backgroundColor: '#16a34a'}}>Save Faculty</button></div>
                        </div>
                    )}
                </div>
            ))}
            
            {/* --- Campus Gallery Section --- */}
            <h3 className="form-section-header" style={{marginTop: '2rem'}}>Campus Gallery</h3>
            <div style={{border: '1px solid #e5e7eb', padding: '1rem', borderRadius: '0.5rem'}}>
                <div className="form-input-grid" style={{gridTemplateColumns: '1fr 1fr'}}>
                    <FormInput label="Gallery Name" name="gallery_name" placeholder="e.g., Library, Auditorium" value={galleryName} onChange={(e) => setGalleryName(e.target.value)} />
                    <div>
                        <label className="form-label">Upload Images</label>
                        <input id="gallery-file-input" type="file" multiple accept="image/*" onChange={(e) => setGalleryFiles(Array.from(e.target.files || []))} className="form-input"/>
                    </div>
                </div>
                <div style={{marginTop: '1rem', display: 'flex', justifyContent: 'flex-end'}}>
                    <button type="button" onClick={handleSaveGallery} className="submit-button" style={{ height: '2.5rem' }} disabled={gallerySaving}>
                        {gallerySaving ? 'Saving...' : 'Save Gallery'}
                    </button>
                </div>
                {galleryFiles.length > 0 && <p style={{marginTop: '0.5rem', fontSize: '0.9rem', color: '#374151'}}>{galleryFiles.length} image(s) selected.</p>}
            </div>

            {/* --- College Facilities Section --- */}
            <h3 className="form-section-header" style={{marginTop: '2rem'}}>College Facilities</h3>
            {facilities.map((facility, index) => (
                <div key={facility.tempId} style={{border: '1px solid #e5e7eb', padding: '1.5rem', borderRadius: '0.5rem', marginBottom: '1.5rem'}}>
                    <h4 style={{fontSize: '1.2rem', fontWeight: '600', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.75rem', marginBottom: '1rem'}}>New Facility</h4>
                    <div className="form-input-grid" style={{gridTemplateColumns: '1fr 1fr'}}><FormInput label="Facility Title" name="title" placeholder="e.g., Central Library" value={facility.title} onChange={(e) => handleFacilityChange(index, e)} /><FormInput label="Category" name="category" placeholder="e.g., Academic, Sports" value={facility.category} onChange={(e) => handleFacilityChange(index, e)} /></div>
                    <div className="form-input-grid" style={{marginTop: '1rem'}}><FormInput label="Description" name="description" value={facility.description} onChange={(e) => handleFacilityChange(index, e)} /></div>
                    <div style={{marginTop: '1rem'}}><label className="form-label">Facility Image</label><input type="file" accept="image/*" className="form-input" onChange={(e) => handleFacilityImageChange(index, e)} /></div>
                    <h5 style={{fontSize: '1rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '0.5rem'}}>Facility Details</h5>
                    {facility.details.map((detail, detailIndex) => (
                        <div key={detailIndex} style={{display: 'grid', gridTemplateColumns: '1fr 2fr 40px', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem'}}>
                            <FormInput label={detailIndex === 0 ? "Heading" : ""} name="heading" value={detail.heading} onChange={(e) => handleFacilityDetailChange(index, detailIndex, e)} />
                            <FormInput label={detailIndex === 0 ? "Content" : ""} name="content" value={detail.content} onChange={(e) => handleFacilityDetailChange(index, detailIndex, e)} />
                            <button type="button" onClick={() => removeFacilityDetail(index, detailIndex)} style={{alignSelf: 'end', height: '2.5rem', border: 'none', background: 'transparent', color: '#ef4444', cursor: 'pointer'}} title="Remove Detail"><Trash2 size={20} /></button>
                        </div>
                    ))}
                    <button type="button" onClick={() => addFacilityDetail(index)} className="submit-button" style={{background: 'none', border: '1px solid #3b82f6', color: '#3b82f6', padding: '0.5rem 1rem', marginTop: '0.5rem'}}>Add Detail</button>
                    <div style={{marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end'}}>
                        <button type="button" onClick={() => handleSaveFacility(index)} className="submit-button" disabled={savingFacility === index}>{savingFacility === index ? 'Saving...' : 'Save Facility'}</button>
                    </div>
                </div>
            ))}
            <button type="button" onClick={addFacility} className="submit-button" style={{backgroundColor: '#3b82f6', display: 'inline-flex', alignItems: 'center'}}>
                <Plus size={20} style={{marginRight: '0.5rem'}}/> Add New Facility
            </button>

            {/* --- College Members Section --- */}
            <h3 className="form-section-header" style={{marginTop: '2rem'}}>College Members</h3>
            {members.map((member, index) => (
                <div key={member.id || index} style={{border: '1px solid #e5e7eb', padding: '1.5rem', borderRadius: '0.5rem', marginBottom: '1.5rem'}}>
                    <div className="form-input-grid" style={{gridTemplateColumns: '1fr 1fr'}}><FormInput label="Member Name" name="name" value={member.name} onChange={(e) => handleMemberChange(index, e)} /><FormInput label="Designation" name="designation" value={member.designation} onChange={(e) => handleMemberChange(index, e)} /></div>
                    <div className="form-input-grid" style={{marginTop: '1rem'}}><FormInput label="Description" name="description" value={member.description} onChange={(e) => handleMemberChange(index, e)} /></div>
                    <div style={{marginTop: '1rem'}}><label className="form-label">Member Image</label><input type="file" accept="image/*" className="form-input" onChange={(e) => handleMemberImageChange(index, e)} /></div>
                    <div style={{marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end'}}>
                        <button type="button" onClick={() => handleSaveMember(index)} className="submit-button" disabled={!!member.id} style={{backgroundColor: member.id ? '#6b7280' : '#16a34a', cursor: member.id ? 'not-allowed' : 'pointer'}}>
                            {member.id ? 'Saved' : 'Save Member'}
                        </button>
                    </div>
                </div>
            ))}
            <button type="button" onClick={addMember} className="submit-button" style={{backgroundColor: '#3b82f6', display: 'inline-flex', alignItems: 'center'}}>
                <Plus size={20} style={{marginRight: '0.5rem'}}/> Add Member
            </button>
        </>
    );
};

export default Step2_Academics;