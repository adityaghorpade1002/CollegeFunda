// src/components/MemberForm.jsx
import React, { useState, useEffect } from 'react';
import { createCollegeMember, updateCollegeMember } from '../../api/Member';
import './MemberForm.css'; // Assuming you have or create this CSS file

const MemberForm = ({ collegeId, existingMember, onSave, onClose }) => {
    const [formData, setFormData] = useState({ name: '', designation: '', description: '' });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(''); // Re-added state for preview URL
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (existingMember) {
            setFormData({
                name: existingMember.name,
                designation: existingMember.designation,
                description: existingMember.description || '',
            });
            setImagePreview(existingMember.image || ''); // Set initial preview
        } else {
            // Reset form for "Add" mode
            setFormData({ name: '', designation: '', description: '' });
            setImageFile(null);
            setImagePreview(''); // Clear preview
        }
    }, [existingMember]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file)); // Create and set preview URL
        } else {
            setImageFile(null);
            // Revert to existing image preview if editing, otherwise clear
            setImagePreview(existingMember ? existingMember.image || '' : ''); 
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            let savedMember;
            const dataToSend = { ...formData };
             // Keep existing image URL if editing and no new file is chosen
            if (existingMember && !imageFile && existingMember.image) {
               dataToSend.image = existingMember.image; 
            }

            if (existingMember) {
                savedMember = await updateCollegeMember(existingMember.id, dataToSend, imageFile);
            } else {
                 if (!imageFile) { // Ensure image is provided when adding
                    alert('Member image is required.');
                    setIsSaving(false);
                    return;
                }
                savedMember = await createCollegeMember({ ...dataToSend, cid: collegeId }, imageFile);
            }
            onSave(savedMember);
        } catch (err) {
            alert('Failed to save member.');
            console.error(err);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content member-form-modal" onClick={e => e.stopPropagation()}> {/* Added class */}
                <h2>{existingMember ? 'Edit' : 'Add'} College Member</h2>
                <form onSubmit={handleSubmit}>
                    
                    {/* Image Preview Area */}
                    <div className="member-image-preview-container">
                        <img 
                            src={imagePreview || 'path/to/placeholder-image.png'} // Provide a placeholder
                            alt="Member Preview" 
                            className="member-preview-image" // Class for fixed size styling
                        />
                    </div>

                    <div className="form-group-edit"><label>Member Image</label><input type="file" name="image" onChange={handleImageChange} accept="image/*" /></div>
                    <div className="form-group-edit"><label>Name</label><input type="text" name="name" value={formData.name} onChange={handleChange} required /></div>
                    <div className="form-group-edit"><label>Designation</label><input type="text" name="designation" value={formData.designation} onChange={handleChange} required /></div>
                    <div className="form-group-edit"><label>Description</label><textarea name="description" value={formData.description} onChange={handleChange} rows="3" /></div>
                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="cancel-btn-edit">Cancel</button>
                        <button type="submit" className="save-button-edit" disabled={isSaving}>
                            {isSaving ? 'Saving...' : 'Save'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MemberForm;