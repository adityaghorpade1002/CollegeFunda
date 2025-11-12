import React, { useState } from 'react';
import './ClaimCollegeModal.css'; // Import the CSS file
import axios from 'axios'; // <-- 1. Import axios to send data to your backend

const ClaimCollegeModal = ({ collegeName, collegeId, onClose, onSubmit }) => {
    
    // --- State to manage the form ---
    const [formData, setFormData] = useState({
        fullName: '',
        collegeEmail: '',
        phone: '',
        jobTitle: '',
    });

    // --- State for file upload ---
    const [proofFile, setProofFile] = useState(null);
    const [uploadError, setUploadError] = useState('');
    
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Update text state on input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    // --- Handle the file selection ---
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProofFile(file);
            setUploadError(''); // Clear previous errors
        }
    };

    // --- (MODIFIED) Handle the form submission ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // 1. Check if a file was selected
        if (!proofFile) {
            setUploadError('Please select a file to upload.');
            return;
        }

        setIsSubmitting(true);
        setUploadError(''); // Clear previous errors

        try {
            // 2. Create a FormData object to bundle the file and text
            const data = new FormData();

            // 3. Append all the text fields
            data.append('fullName', formData.fullName);
            data.append('collegeEmail', formData.collegeEmail);
            data.append('phone', formData.phone);
            data.append('jobTitle', formData.jobTitle);
            data.append('collegeId', collegeId);
            data.append('collegeName', collegeName);

            // 4. Append the file. The key 'proofDocument' MUST match
            //    the 'upload.single('proofDocument')' in your backend route.
            data.append('proofDocument', proofFile);

            // 5. Send the FormData to your NEW backend endpoint
            await axios.post(
                'http://localhost:3001/api/claim-college', // Use the new route
                data, 
                {
                    headers: {
                        'Content-Type': 'multipart/form-data', // This header is essential
                    },
                }
            );

            // 6. Call the parent's onSubmit (which just closes the modal)
            onSubmit(formData); 
            
        } catch (error) {
            console.error('Error in claim submission:', error);
            // Get error message from backend if it exists
            setUploadError(`Submission failed: ${error.response?.data?.message || error.message}`);
            setIsSubmitting(false);
        }
    };

    return (
        <div className="claim-modal__overlay" onClick={onClose}>
            <div className="claim-modal__content" onClick={(e) => e.stopPropagation()}>
                
                <button className="claim-modal__close-btn" onClick={onClose} aria-label="Close modal">
                    &times;
                </button>
                
                <h2 className="claim-modal__header">Claim College Profile</h2>
                <p className="claim-modal__subheader">
                    You are requesting access for: <strong>{collegeName}</strong>.
                    Please provide your official details for verification.
                </p>
                
                <form className="claim-modal__form" onSubmit={handleSubmit}>
                    
                    {/* ... (Full Name, Email, Phone, Job Title fields are unchanged) ... */}
                    <div className="claim-modal__form-group">
                        <label className="claim-modal__label" htmlFor="fullName">Your Full Name</label>
                        <input
                            type="text" id="fullName" name="fullName"
                            value={formData.fullName} onChange={handleChange}
                            className="claim-modal__input"
                            placeholder="e.g., Dr. Jane Smith" required
                        />
                    </div>
                    
                    <div className="claim-modal__form-group">
                        <label className="claim-modal__label" htmlFor="collegeEmail">Official College Email</label>
                        <input
                            type="email" id="collegeEmail" name="collegeEmail"
                            value={formData.collegeEmail} onChange={handleChange}
                            className="claim-modal__input"
                            placeholder="e.g., jane.smith@college.edu" required
                        />
                    </div>
                    
                    <div className="claim-modal__form-group">
                        <label className="claim-modal__label" htmlFor="phone">Phone Number</label>
                        <input
                            type="tel" id="phone" name="phone"
                            value={formData.phone} onChange={handleChange}
                            className="claim-modal__input"
                            placeholder="For verification" required
                        />
                    </div>

                    <div className="claim-modal__form-group">
                        <label className="claim-modal__label" htmlFor="jobTitle">Your Job Title / Position</label>
                        <input
                            type="text" id="jobTitle" name="jobTitle"
                            value={formData.jobTitle} onChange={handleChange}
                            className="claim-modal__input"
                            placeholder="e.g., Admissions Director" required
                        />
                    </div>

                    {/* --- File Upload Field (JSX is unchanged) --- */}
                    <div className="claim-modal__form-group">
                        <label className="claim-modal__label" htmlFor="proofDocument">
                            Proof of Affiliation (e.g., College ID)
                        </label>
                        <input
                            type="file"
                            id="proofDocument"
                            name="proofDocument"
                            onChange={handleFileChange}
                            className="claim-modal__file-input"
                            accept="image/png, image/jpeg, application/pdf"
                        />
                        {/* Show file name or submitting status */}
                        {isSubmitting && (
                            <div className="claim-modal__upload-status">Submitting...</div>
                        )}
                        {!isSubmitting && proofFile && (
                            <div className="claim-modal__upload-status claim-modal__upload-status--success">
                                Selected: {proofFile.name}
                            </div>
                        )}
                        {uploadError && (
                            <div className="claim-modal__upload-status claim-modal__upload-status--error">
                                {uploadError}
                            </div>
                        )}
                    </div>
                    {/* --- End of File Upload Field --- */}

                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className={`claim-modal__submit-btn ${isSubmitting ? 'claim-modal__submit-btn--disabled' : ''}`}
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit Request'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ClaimCollegeModal;