// src/components/GalleryAddForm.jsx
import React, { useState } from 'react';
import { createCollegeGallery } from '../../api/Gallery';
import './Gallery.css'; // Assuming you have a shared modal CSS

const GalleryAddForm = ({ collegeId, onSave, onClose }) => {
    const [facilityName, setFacilityName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!facilityName.trim()) {
            setError('Gallery name cannot be empty.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const newGalleryData = {
                facility_name: facilityName
            };
            
            // Call the API function from api/Gallery.js
            const savedGallery = await createCollegeGallery(collegeId, newGalleryData);
            
            // Pass the new gallery object back to CollegeEdit to update its state
            onSave(savedGallery); 
            onClose(); // Close the modal

        } catch (err) {
            console.error("Failed to create gallery:", err);
            setError("Failed to save gallery. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Add New Gallery</h2>
                    <button onClick={onClose} className="modal-close-btn">&times;</button>
                </div>
                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-group-edit">
                        <label htmlFor="galleryName">Gallery Name</label>
                        <input
                            id="galleryName"
                            type="text"
                            value={facilityName}
                            onChange={(e) => setFacilityName(e.target.value)}
                            placeholder="e.g., 'Library' or 'Campus Life'"
                            disabled={loading}
                        />
                    </div>
                    
                    {error && <p className="error-message">{error}</p>}

                    <div className="modal-footer">
                        <button type="button" onClick={onClose} className="btn-cancel" disabled={loading}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-save" disabled={loading}>
                            {loading ? 'Saving...' : 'Save'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default GalleryAddForm;