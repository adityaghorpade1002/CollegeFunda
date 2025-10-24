import React from 'react';
import { useCollegeAuth } from '../context/CollegeAuthContext';

const CollegeDashboard = () => {
    const { college } = useCollegeAuth();
    return (
        <div>
            <h1>College Dashboard</h1>
            <p>Welcome {college?.name || 'College'}.</p>
            <p>Status: {college?.status || 'unknown'}</p>
        </div>
    );
};

export default CollegeDashboard;


