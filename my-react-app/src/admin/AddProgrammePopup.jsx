// src/components/AddProgrammePopup.jsx

import React, { useState } from 'react';
import { X } from 'lucide-react'; // Using an icon for the close button
import { addProgramme } from '../api/Programme'; // Import the API function
import './style/addProgrammePopup.css'; // We'll create this CSS file next
const AddProgrammePopup = ({ onClose }) => {
    const [programmeName, setProgrammeName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (event) => {
        event.preventDefault(); // Prevent default form submission

        // Basic validation
        if (!programmeName.trim()) {
            setError('Programme name cannot be empty.');
            return;
        }

        setLoading(true);
        setError(null);

        try {
           console.log("Deep Inn");
            const newProgramme = await addProgramme({ programme_name: programmeName });
            console.log('Successfully added:', newProgramme);
            
            
            alert(`Programme "${programmeName}" added successfully!`);
            
            onClose(); // Close the popup on success

        } catch (err) {
            setError('Failed to add programme. Please try again.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    
    // This stops the popup from closing when you click inside it
    const handlePopupContentClick = (e) => e.stopPropagation();

    return (
        <div className="popup-overlay" onClick={onClose}>
            <div className="popup-content" onClick={handlePopupContentClick}>
                {/* Header */}
                <div className="popup-header">
                    <h2>Add Programme</h2>
                    <button onClick={onClose} className="close-btn" title="Close">
                        <X size={24} />
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="popup-body">
                    <div className="input-group">
                        <input
                            type="text"
                            value={programmeName}
                            onChange={(e) => setProgrammeName(e.target.value)}
                            placeholder="Enter programme name"
                            className="programme-input"
                            disabled={loading}
                        />
                        <button type="submit" className="add-btn" disabled={loading}>
                            {loading ? 'Adding...' : 'Add'}
                        </button>
                    </div>
                     {/* Display error message if any */}
                    {error && <p className="error-message">{error}</p>}
                </form>
            </div>
        </div>
    );
};

export default AddProgrammePopup;