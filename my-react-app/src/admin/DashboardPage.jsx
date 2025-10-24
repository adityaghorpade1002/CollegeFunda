import React, { useState, useEffect } from 'react';
// 1. Import Link and useOutletContext from react-router-dom
import { Link, useOutletContext } from 'react-router-dom';
import { Building, Users, CheckCircle, BarChart2, PlusCircle } from 'lucide-react';
import { getColleges } from '../api/College'; // Make sure this path is correct
import './style/DashboardPage.css'; // Import the new CSS file
import AddProgrammePopup from './AddProgrammePopup'; // Adjust path if needed
import './style/adminBase.css';
// Helper component for stat cards
const StatCard = ({ icon, label, value }) => (
    <div className="stat-card">
        <div className="stat-icon-wrapper">
            {icon}
        </div>
        <div style={{ marginLeft: '1rem' }}>
            <p className="stat-label">{label}</p>
            <p className="stat-value">{value}</p>
        </div>
    </div>
);

// 2. Refactor the link component to use <Link> and accept an onClick handler
const AddCollegeLink = ({ onClick }) => (
    <Link to="/admin/add-college" onClick={onClick} className="add-college-link">
        <PlusCircle size={20} />
        <span>Add College</span>
    </Link>
);




// 3. Update the main DashboardPage component
const DashboardPage = () => {
    // Props like setPage and page are no longer needed
    // We get setIsSidebarOpen from the parent layout route via context
    const { setIsSidebarOpen } = useOutletContext();
    const [isPopupOpen, setIsPopupOpen] = useState(false);


    const [colleges, setColleges] = useState([]);
    const [stats, setStats] = useState({
        totalColleges: 0,
        totalStudents: 15320,
        newApplications: 45,
        reviewsPending: 12,
    });
    const [error, setError] = useState(null);

    const AddProgrammeLink = () => (
        <>
            <div className="add-programme-link" onClick={() => setIsPopupOpen(true)}>
                <PlusCircle size={20} />
                <span>Add Programme</span>
            </div>
            {isPopupOpen && <AddProgrammePopup onClose={() => setIsPopupOpen(false)} />}
        </>

    );

// In DashboardPage.jsx

    useEffect(() => {
        const fetchColleges = async () => {
            try {
                // 1. Get the full response object from the API
                const response = await getColleges(); 
                
                // 2. Set the 'colleges' state with the ARRAY inside the response
                if (response && Array.isArray(response.data)) {
                    setColleges(response.data);
                }

                // 3. (BONUS FIX) Use the accurate total count from pagination for the stats
                if (response && response.pagination) {
                     setStats(prevStats => ({ 
                        ...prevStats, 
                        totalColleges: response.pagination.totalRecords 
                    }));
                }
               
                setError(null);
            } catch (err) {
                setError('Failed to fetch colleges. Please try again later.');
                console.error(err);
            }
        };

        fetchColleges();
    }, []);
    
    // This handler will close the sidebar on mobile when a link is clicked
    const handleLinkClick = () => {
        if (window.innerWidth < 768 && setIsSidebarOpen) {
            setIsSidebarOpen(false);
        }
    };

    return (
        <div>
            <h1 className="page-title">Dashboard</h1>
            <div className="stats-grid">
                <StatCard icon={<Building size={28} style={{ color: '#1e40af' }} />} label="Total Colleges" value={stats.totalColleges} />
                <StatCard icon={<Users size={28} style={{ color: '#166534' }} />} label="Total Students" value={stats.totalStudents.toLocaleString()} />
                <StatCard icon={<CheckCircle size={28} style={{ color: '#854d0e' }} />} label="New Applications" value={stats.newApplications} />
                <StatCard icon={<BarChart2 size={28} style={{ color: '#991b1b' }} />} label="Reviews Pending" value={stats.reviewsPending} />
            </div>

            <div className="recent-colleges-container">
                <div className="recent-colleges-header">
                    <h2 className="recent-colleges-title">Recently Added Colleges</h2>
                    {/* 4. Pass the click handler to the updated link component */}
                    <div className="Add-buttons">


                        <AddCollegeLink onClick={handleLinkClick} />    
                        <AddProgrammeLink  />
                    </div>
                </div>
                <div className="recent-colleges-table-wrapper">
                    <table className="recent-colleges-table">
                        <thead>
                            <tr>
                                <th>College Id : </th>
                                <th>College Name</th>
                                <th>City</th>
                            </tr>
                        </thead>
                        <tbody>
                            {error && <tr><td colSpan="2">{error}</td></tr>}
                            {!error && colleges.map((college) => (
                                <tr key={college.cid}>
                                    <td>{college.cid}</td>
                                    <td>{college.college_name}</td>
                                    <td>{college.city}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
