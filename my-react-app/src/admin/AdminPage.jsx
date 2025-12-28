// src/AdminPage.js

import React, { useState } from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import DashboardPage from './DashboardPage';
import AddCollegePage from './AddCollegePage';
import ManageCollege from './ManageCollege';
import ManageStudentsPage from './ManageStudentPage';
import ManageCourse from './CoursePage'; 
import CollegeCourse from './CollegeCourse'; 
import PlaceholderPage from './PlaceholderPage';
import Header from './Header';
import SidebarAdmin from './SidebarAdmin';
import LeadPage from './LeadPage';
import CollegeCourseEdit from './component/CollegeCourseEdit';
import './admin_style.css';
import './style/adminBase.css';
import CollegeEdit from './CollegeEdit';
import ClaimCollege from './ClaimCollege';
import HandleLead from './HandleLead';
import AdminContact from './AdminContact';


// This component now acts as the layout for all admin pages
const AdminLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="admin-app">
            <div className="app-container">
                <SidebarAdmin isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
                <div className="main-content-wrapper">
                    <Header setIsSidebarOpen={setIsSidebarOpen} />
                    <main className="main-content">
                        {/* The Outlet component will render the matched child route component */}
                        <Outlet context={{ setIsSidebarOpen }} />
                    </main>
                </div>
            </div>
        </div>
    );
};

// This is the main component that defines the routing structure
const AdminPage = () => {
    return (
        <Routes>
            {/* All routes inside are nested under the AdminLayout mounted at /admin/* */}
            <Route element={<AdminLayout />}>
                {/* The default page shown at "/admin" */}
                <Route index element={<DashboardPage />} /> 
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="add-college" element={<AddCollegePage />} />
                <Route path="manage-colleges" element={<ManageCollege />} />
                <Route path="manage-students" element={<ManageStudentsPage />} />
                <Route path="manage-course" element={<ManageCourse />} />
                <Route path="college-course/:cid" element={<CollegeCourse />}/>
                <Route path="college-edit/:cid" element={<CollegeEdit />}/>
                <Route path="edit-college/:cid/course/:ccid" element={<CollegeCourseEdit />} />
                 <Route path="push-leads" element={<LeadPage/>}/>
                <Route path="manage-leads" element={<HandleLead/>}/>
                <Route path="claim-colleges" element={<ClaimCollege/>}/>
                
                <Route path="user-comments" element={<AdminContact/>}/>
                {/* You can add a "Not Found" page for unmatched admin routes */}
                <Route path="*" element={<PlaceholderPage title="404 - Page Not Found" />} />
            </Route>
        </Routes>
    );
};

export default AdminPage;