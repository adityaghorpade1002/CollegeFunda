import React from 'react';
import { NavLink } from 'react-router-dom';
// 1. Import the 'Send' icon for the new Leads tab
import { LayoutDashboard, Building, Users, School, Send, Book , ArrowUpFromLine, BadgeCheck,MessageCircle} from 'lucide-react'; 

const SidebarAdmin = ({ isSidebarOpen, setIsSidebarOpen }) => {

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

                    {/* --- 2. NEW LEAD TAB ADDED --- */}
                    <NavLink
                        to="push-leads"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={handleLinkClick}
                    >
                        <ArrowUpFromLine/>
                        <span className="nav-link-text">Push Leads</span>
                    </NavLink>


                    {/* --- END NEW LEAD TAB --- */}
                    <NavLink
                        to="manage-leads"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={handleLinkClick}
                    >
                        <Send /> {/* Using the Send icon */}
                        <span className="nav-link-text">Manage Leads</span>
                    </NavLink>
                    <NavLink
                        to="claim-colleges"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={handleLinkClick}
                    >
                        <BadgeCheck />
                        <span className="nav-link-text">Claim Colleges</span>
                    </NavLink>
                    <NavLink
                        to="manage-course"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={handleLinkClick}
                    >
                        <Book /> {/* Changed to 'Book' icon for clarity */}
                        <span className="nav-link-text">Manage Course</span>
                    </NavLink>
                    <NavLink
                        to="user-comments"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        onClick={handleLinkClick}
                    >
                        <MessageCircle /> {/* Changed to 'Book' icon for clarity */}
                        <span className="nav-link-text">User Comment</span>
                    </NavLink>
                </nav>
            </aside>
            {isSidebarOpen && <div className="sidebar-overlay" onClick={() => setIsSidebarOpen(false)}></div>}
        </>
    );
};

export default SidebarAdmin;