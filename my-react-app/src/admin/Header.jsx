import React from 'react';
import { Menu } from 'lucide-react';

const Header = ({ setIsSidebarOpen }) => {
    return (
        <header className="header">
            <button className="mobile-menu-button" onClick={() => setIsSidebarOpen(true)}>
                <Menu />
            </button>
            <h2 className="header-title">Welcome, Admin!</h2>
            <div>
                <img src="https://placehold.co/40x40/E2E8F0/4A5568?text=A" alt="Admin" className="admin-avatar" />
            </div>
        </header>
    );
};

export default Header;
