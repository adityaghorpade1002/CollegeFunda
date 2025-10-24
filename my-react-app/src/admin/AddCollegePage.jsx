// Example: src/pages/AddCollegePage.js
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import StepOne from './StepOne';
import Step2_Academics from './StepTwo';

const AddCollegePage = () => {
    const [step, setStep] = useState('StepOne');
    const [newCollegeId, setNewCollegeId] = useState(null);
    const location = useLocation();

    // This function will be passed as a prop to StepOne
    const handleCollegeCreated = (collegeData) => {
        if (collegeData && collegeData.cid) {
            setNewCollegeId(collegeData.cid); // 1. Save the new college ID
            setStep('StepTwo');               // 2. Move to the next step
        } else {
            // Handle cases where cid might not be returned
            console.error("Failed to get college ID after creation.");
        }
    };

    // Allow direct work on StepTwo by passing ?cid=123 in the URL
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const cidParam = params.get('cid');
        if (cidParam) {
            setNewCollegeId(Number(cidParam));
            setStep('StepTwo');
        }
    }, [location.search]);

    return (
        <div>
            {step === 'StepOne' && (
                <StepOne onCollegeCreated={handleCollegeCreated} />
            )}
            {step === 'StepTwo' && newCollegeId && (
                <Step2_Academics collegeId={newCollegeId} />
            )}
        </div>
    );
};

export default AddCollegePage;