import React, { useState } from 'react';
import { createNbaProgram } from '../../api/Department'; // Make sure this API function exists

const NbaProgramForm = ({ collegeId, onSave, onClose }) => {
    const [program, setProgram] = useState({
        programName: '',
        status: 'Provisional Accreditation',
        startDate: '',
        validity: ''
    });
    const [isSaving, setIsSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProgram(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            const payload = {
                cid: collegeId,
                program_name: program.programName,
                status: program.status,
                start_date: program.startDate,
                end_date: program.validity
            };
            const savedProgram = await createNbaProgram(payload);
            onSave(savedProgram); // Pass the new program back to the parent
        } catch (err) {
            alert('Failed to save NBA program. Please try again.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h2>Add NBA Accreditation</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group-edit">
                        <label>Program Name</label>
                        <input type="text" name="programName" value={program.programName} onChange={handleChange} required />
                    </div>
                    <div className="form-group-edit">
                        <label>Status</label>
                        <select name="status" value={program.status} onChange={handleChange}>
                            <option>Provisional Accreditation</option>
                            <option>Full Accreditation</option>
                        </select>
                    </div>
                    <div className="form-group-edit">
                        <label>Start Date</label>
                        <input type="date" name="startDate" value={program.startDate} onChange={handleChange} required />
                    </div>
                    <div className="form-group-edit">
                        <label>Validity Date</label>
                        <input type="date" name="validity" value={program.validity} onChange={handleChange} required />
                    </div>
                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="cancel-btn-edit">Cancel</button>
                        <button type="submit" className="save-button-edit" disabled={isSaving}>
                            {isSaving ? 'Saving...' : 'Save Program'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NbaProgramForm;