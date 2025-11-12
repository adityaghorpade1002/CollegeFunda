import React, { useState } from 'react';
import { Routes, Route, Outlet, Navigate } from 'react-router-dom';
import CollegeHeader from './components/CollegeHeader';
import CollegeSidebar from './components/CollegeSidebar';
import './style/collegeBase.css';
import CollegeDashboard from './pages/CollegeDashboard';
import StudentLead from './pages/StudentLead';
import CollegeLogout from './pages/CollegeLogout';
import { useCollegeAuth } from './context/CollegeAuthContext';
import LeadsAvailed from './pages/LeadsAvailed';

const CollegeLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    return (
        <div className="admin-app">
            <div className="app-container">
                <CollegeSidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
                <div className="main-content-wrapper">
                    <CollegeHeader setIsSidebarOpen={setIsSidebarOpen} />
                    <main className="main-content">
                        <Outlet context={{ setIsSidebarOpen }} />
                    </main>
                </div>
            </div>
        </div>
    );
};

const RequireActiveCollege = ({ children }) => {
    const { isAuthenticated, college } = useCollegeAuth();
    if (!isAuthenticated) return <Navigate to="/college/login" replace />;
    if (!college?.status || college.status !== 'active') return <Navigate to="/college/collegeAdmin/dashboard" replace />;
    return children;
};

const CollegePage = () => {
    return (
        <Routes>
            <Route element={<CollegeLayout />}> 
                <Route index element={<CollegeDashboard />} />
                <Route path="collegeAdmin/dashboard" element={<CollegeDashboard />} />
                <Route
                    path="collegeAdmin/student-lead"
                    element={
                        <RequireActiveCollege>
                            <StudentLead />
                        </RequireActiveCollege>
                    }
                />
                <Route path='collegeAdmin/lead-availed' element={<LeadsAvailed/>} />
                <Route path="collegeAdmin/logout" element={<CollegeLogout />} />
            </Route>
        </Routes>
    );
};

export default CollegePage;


