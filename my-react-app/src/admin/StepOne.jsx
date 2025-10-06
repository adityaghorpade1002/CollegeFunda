import React, { useState } from 'react';
import {createCollege} from '../api/CreateCollege.js'
import './style/addCollege.css';
const FormInput = ({ label, name, ...props }) => (
    <div>
        <label htmlFor={name} className="form-label">{label}</label>
        <input id={name} name={name} {...props} className="form-input" />
    </div>
);

const StepOne = ({step, setStep}) => {
    const [formData, setFormData] = useState({
        college_name: '',
        college_short_name: '',
        city: '',
        state: '',
        country: 'India',
        description: '',
        established_year: '',
        college_url: '',
        college_logo: null,
        affiliation: 'University',
        college_type: 'Private',
        contact: '',
        email: '',
        naac_grade: '',
        naac_cgpa: '',
        naac_validity: '',
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFormData(prev => ({ ...prev, college_logo: e.target.files[0] }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        console.log("Submitting Form Data:", formData);
        // This is where you would make the API call to your backend
        alert("College data submitted! Check the console for the final object.");
        await createCollege(formData);
        setIsLoading(false);
        setStep('StepTwo');
    };

    return (
        <div>
            <h1 className="page-title">Add New College</h1>
            <div className="page-content-container">
                <form onSubmit={handleSubmit} className="form">
                    {/* --- Basic Info Section --- */}
                    <h3 className="form-section-header">Basic Information</h3>
                    <div className="form-input-grid">
                        <FormInput label="College Name" name="college_name" value={formData.college_name} onChange={handleInputChange} required />
                        <FormInput label="College Short Name" name="college_short_name" value={formData.college_short_name} onChange={handleInputChange} />
                    </div>
                    <FormInput label="Description" name="description" as="textarea" rows="4" value={formData.description} onChange={handleInputChange} />
                    <div className="form-input-grid">
                        <FormInput label="Email" name="email" type="email" value={formData.email} onChange={handleInputChange} required />
                        <FormInput label="Contact Number" name="contact" type="tel" value={formData.contact} onChange={handleInputChange} />
                    </div>
                    <div className="form-input-grid">
                        <FormInput label="City" name="city" value={formData.city} onChange={handleInputChange} />
                        <FormInput label="State" name="state" value={formData.state} onChange={handleInputChange} />
                        <FormInput label="Country" name="country" value={formData.country} onChange={handleInputChange} />
                        <FormInput label="Established Year" name="established_year" type="number" value={formData.established_year} onChange={handleInputChange} />
                    </div>
                    <div className="form-input-grid">
                        <FormInput label="College URL" name="college_url" type="url" value={formData.college_url} onChange={handleInputChange} />
                        <FormInput label="College Logo" name="college_logo" type="file" onChange={handleFileChange} accept="image/*" />
                    </div>
                    <div className="form-input-grid">
                        <div>
                            <label className="form-label">Affiliation</label>
                            <select name="affiliation" value={formData.affiliation} onChange={handleInputChange} className="form-select">
                                <option>University</option><option>Autonomous</option><option>Deemed</option>
                            </select>
                        </div>
                        <div>
                            <label className="form-label">College Type</label>
                            <select name="college_type" value={formData.college_type} onChange={handleInputChange} className="form-select">
                                <option>Private</option><option>Government</option><option>Deemed</option><option>Central</option>
                            </select>
                        </div>
                    </div>

                    {/* --- Accreditation Section --- */}
                    <h3 className="form-section-header">NAAC Accreditation</h3>
                    <div className="form-input-grid">
                        <FormInput label="NAAC Grade" name="naac_grade" value={formData.naac_grade} onChange={handleInputChange} />
                        <FormInput label="NAAC CGPA" name="naac_cgpa" type="number" step="0.01" value={formData.naac_cgpa} onChange={handleInputChange} />
                        <FormInput label="NAAC Validity" name="naac_validity" type="date" value={formData.naac_validity} onChange={handleInputChange} />
                    </div>

                    {/* --- Form Footer --- */}
                    <div className="form-footer">
                        <button type="submit" className="submit-button" disabled={isLoading}>
                            {isLoading ? 'Saving...' : 'Save College'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StepOne;
