import React, { useEffect } from 'react';
import { useCollegeAuth } from '../context/CollegeAuthContext';

const CollegeLogout = () => {
    const { logout } = useCollegeAuth();
    useEffect(() => {
        logout();
    }, [logout]);
    return <p>Logging out...</p>;
};

export default CollegeLogout;


