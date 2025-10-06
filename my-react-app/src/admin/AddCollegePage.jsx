import React, { useState } from 'react';
import StepOne from './StepOne';
import StepTwo from './StepTwo'


const AddCollegePage = () => {
    const [step, setStep] = useState('');

    const render = () =>{
        switch (step){
            case 'StepOne':
                return <StepOne step={step} setStep={setStep}/>
            case 'StepTwo':
                return <StepTwo step={step} setStep={setStep} collegeId={2}/>
            default :
                return <StepOne step={step} setStep={setStep}/>
        }

    }

    return (
        <>
            {render()}
        </>
    );
};

export default AddCollegePage;
