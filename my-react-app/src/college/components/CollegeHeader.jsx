import React from 'react';
import { Menu } from 'lucide-react';

const CollegeHeader = ({ setIsSidebarOpen }) => {
    return (
        <header className="header">
            <button className="mobile-menu-button" onClick={() => setIsSidebarOpen(true)}>
                <Menu />
            </button>
            <h2 className="header-title">Welcome, College!</h2>
            <div>
                <img src="https://placehold.co/40x40/E2E8F0/4A5568?text=C" alt="College" className="admin-avatar" />
            </div>
        </header>
    );
};

export default CollegeHeader;


