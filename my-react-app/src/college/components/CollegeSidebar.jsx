import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, LogOut, School, ClipboardCheck } from 'lucide-react';
import { useCollegeAuth } from '../context/CollegeAuthContext';

const CollegeSidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {
    const { college } = useCollegeAuth();

    const handleLinkClick = () => {
        if (window.innerWidth < 768) {
            setIsSidebarOpen(false);
        }
    };

    const isActive = college?.status === 'active';

    return (
        <>
            <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <School size={32} style={{ color: '#60a5fa' }} />
                    <h1 className="sidebar-title">College Portal</h1>
                </div>
                <nav className="sidebar-nav">
                    <NavLink to="collegeAdmin/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={handleLinkClick}>
                        <LayoutDashboard />
                        <span className="nav-link-text">Dashboard</span>
                    </NavLink>

                    {isActive && (
                        <NavLink to="collegeAdmin/student-lead" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={handleLinkClick}>
                            <Users />
                            <span className="nav-link-text">Student Lead</span>
                        </NavLink>
                    )}

                    {/* 3. Added the new "Lead Availed" tab */}
                    <NavLink to="collegeAdmin/lead-availed" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={handleLinkClick}>
                        <ClipboardCheck />
                        <span className="nav-link-text">Lead Availed</span>
                    </NavLink>

                    <NavLink to="collegeAdmin/logout" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={handleLinkClick}>
                        <LogOut />
                        <span className="nav-link-text">Logout</span>
                    </NavLink>
                </nav>
            </aside>
            {isSidebarOpen && <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)}></div>}
        </>
    );
};

export default CollegeSidebar;


