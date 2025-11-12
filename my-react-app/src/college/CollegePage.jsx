import React, { useState } from 'react';
import { Routes, Route, Outlet, Navigate } from 'react-router-dom';
import CollegeHeader from './components/CollegeHeader';
import CollegeSidebar from './components/CollegeSidebar';
import './style/collegeBase.css';
import CollegeDashboard from './pages/CollegeDashboard';
import StudentLead from './pages/StudentLead';
import CollegeLogout from './pages/CollegeLogout';
import ProtectedRoute from './components/ProtectedRoute';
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
// From your CollegePage.jsx
const RequireActiveCollege = ({ children }) => {
    // 1. Get isLoading here as well!
    const { isAuthenticated, college, isLoading } = useCollegeAuth();

    // 2. Add the loading check
    if (isLoading) {
        return <p>Loading session...</p>;
    }

    // 3. Now your other checks are safe
    if (!isAuthenticated) return <Navigate to="/college/login" replace />;
    if (!college?.status || college.status !== 'active') {
        // Redirect them to the dashboard if they aren't active
        return <Navigate to="/college/collegeAdmin/dashboard" replace />;
    }
    
    return children;
};

const CollegePage = () => {
    return (
        <Routes>
            <Route element={<CollegeLayout />}>
                <Route element={<ProtectedRoute />}>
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
                    <Route path='collegeAdmin/lead-availed' element={<LeadsAvailed />} />
                    <Route path="collegeAdmin/logout" element={<CollegeLogout />} />
                </Route>
            </Route>
        </Routes>
    );
};

export default CollegePage;


