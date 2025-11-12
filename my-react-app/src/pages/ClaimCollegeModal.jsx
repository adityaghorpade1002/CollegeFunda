import React, { useState, useEffect } from 'react'; // <-- Import useEffect
import './ClaimCollegeModal.css';
import axios from 'axios';

const ClaimCollegeModal = ({ collegeName, collegeId, onClose, onSubmit }) => {
    
    // ... (all your useState hooks are unchanged) ...
    const [formData, setFormData] = useState({
        fullName: '',
        collegeEmail: '',
        phone: '',
        jobTitle: '',
    });
    const [proofFile, setProofFile] = useState(null);
    const [uploadError, setUploadError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);


    // --- (NEW) This effect controls the background scroll ---
    useEffect(() => {
        // When the modal mounts (opens)
        document.body.style.overflow = 'hidden';

        // Cleanup function: When the modal unmounts (closes)
        return () => {
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        };
    }, []); // Empty array means this runs only once when modal opens

    // ... (your handleChange, handleFileChange, and handleSubmit functions are all unchanged) ...
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProofFile(file);
            setUploadError('');
        }
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!proofFile) {
            setUploadError('Please select a file to upload.');
            return;
        }

        setIsSubmitting(true);
        setUploadError('');

        try {
            const data = new FormData();
            data.append('fullName', formData.fullName);
            data.append('collegeEmail', formData.collegeEmail);
            data.append('phone', formData.phone);
            data.append('jobTitle', formData.jobTitle);
            data.append('collegeId', collegeId);
            data.append('collegeName', collegeName);
            data.append('proofDocument', proofFile);

            await axios.post(
                'http://localhost:3001/api/claim-college', 
                data, 
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );
            
            onSubmit(formData); 
            
        } catch (error) {
            console.error('Error in claim submission:', error);
            setUploadError(`Submission failed: ${error.response?.data?.message || error.message}`);
            setIsSubmitting(false);
        }
    };


    // --- The JSX is unchanged, but will use the new overlay style ---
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
                    
                    {/* ... (Full Name) ... */}
                    <div className="claim-modal__form-group">
                        <label className="claim-modal__label" htmlFor="fullName">Your Full Name</label>
                        <input
                            type="text" id="fullName" name="fullName"
                            value={formData.fullName} onChange={handleChange}
                            className="claim-modal__input"
                            placeholder="e.g., Dr. Jane Smith" required
                        />
                    </div>
                    
                    {/* ... (Email) ... */}
                    <div className="claim-modal__form-group">
                        <label className="claim-modal__label" htmlFor="collegeEmail">Official College Email</label>
                        <input
                            type="email" id="collegeEmail" name="collegeEmail"
                            value={formData.collegeEmail} onChange={handleChange}
                            className="claim-modal__input"
                            placeholder="e.g., jane.smith@college.edu" required
                        />
                    </div>
                    
                    {/* ... (Phone) ... */}
                    <div className="claim-modal__form-group">
                        <label className="claim-modal__label" htmlFor="phone">Phone Number</label>
                        <input
                            type="tel" id="phone" name="phone"
                            value={formData.phone} onChange={handleChange}
                            className="claim-modal__input"
                            placeholder="For verification" required
                        />
                    </div>

                    {/* ... (Job Title) ... */}
                    <div className="claim-modal__form-group">
                        <label className="claim-modal__label" htmlFor="jobTitle">Your Job Title / Position</label>
                        <input
                            type="text" id="jobTitle" name="jobTitle"
                            value={formData.jobTitle} onChange={handleChange}
                            className="claim-modal__input"
                            placeholder="e.g., Admissions Director" required
                        />
                    </div>

                    {/* --- File Upload Field --- */}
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