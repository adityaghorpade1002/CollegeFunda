import React from 'react';
// 1. Import NavLink from react-router-dom
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Building, Users, School } from 'lucide-react';

// 2. Remove 'setPage' and 'page' from props, as they are no longer needed.
const SidebarAdmin = ({ isSidebarOpen, setIsSidebarOpen }) => {

    // This function will be called on any link click to close the sidebar on mobile.
    const handleLinkClick = () => {
        if (window.innerWidth < 768) {
            setIsSidebarOpen(false);
        }
    };

    return (
        <>
            <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <School size={32} style={{ color: '#60a5fa' }} />
                    <h1 className="sidebar-title">CollegeFunda</h1>
                </div>
                <nav className="sidebar-nav">
                    {/* 3. Replace your custom NavLink component with the one from react-router-dom */}
                    
                    {/* Use the 'to' prop for the URL path */}
                    {/* Use the 'className' prop as a function to determine the active state */}
                    <NavLink
                        to="dashboard"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={handleLinkClick}
                    >
                        <LayoutDashboard />
                        <span className="nav-link-text">Dashboard</span>
                    </NavLink>

                    <NavLink
                        to="manage-colleges"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={handleLinkClick}
                    >
                        <Building />
                        <span className="nav-link-text">Manage Colleges</span>
                    </NavLink>

                    <NavLink
                        to="manage-students"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={handleLinkClick}
                    >
                        <Users />
                        <span className="nav-link-text">Manage Students</span>
                    </NavLink>

                    <NavLink
                        to="manage-course"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={handleLinkClick}
                    >
                        <Users />
                        <span className="nav-link-text">Manage Course</span>
                    </NavLink>
                </nav>
            </aside>
            {isSidebarOpen && <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)}></div>}
        </>
    );
};

export default SidebarAdmin;