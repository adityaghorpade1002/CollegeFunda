import React, { useState, useEffect, useCallback } from 'react';
import { getColleges } from '../api/College'; // Adjust path to your api file
import './style/manageCollege.css'; // Ensure this is the correct path
import { Search } from 'lucide-react';
import FilterComponent from './FiterComponent';
import { useNavigate } from 'react-router-dom';
import './style/adminBase.css'; // Base styles for admin pages
// Pagination component remains the same, it's already correct!
const Pagination = ({ totalPages, currentPage, onPageChange }) => {
    // ... no changes needed here
    if (totalPages <= 1) { return null; }
    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxPagesToShow = 5;
        const halfPages = Math.floor(maxPagesToShow / 2);
        if (totalPages <= maxPagesToShow) {
            for (let i = 1; i <= totalPages; i++) {
                pageNumbers.push(i);
            }
        } else {
            let startPage, endPage;
            if (currentPage <= halfPages + 1) {
                startPage = 1; endPage = maxPagesToShow;
            } else if (currentPage + halfPages >= totalPages) {
                startPage = totalPages - maxPagesToShow + 1; endPage = totalPages;
            } else {
                startPage = currentPage - halfPages; endPage = currentPage + halfPages;
            }
            if (startPage > 1) {
                pageNumbers.push(1);
                if (startPage > 2) {
                    pageNumbers.push('...');
                }
            }
            for (let i = startPage; i <= endPage; i++) {
                pageNumbers.push(i);
            }
            if (endPage < totalPages) {
                if (endPage < totalPages - 1) {
                    pageNumbers.push('...');
                }
                pageNumbers.push(totalPages);
            }
        }
        return pageNumbers;
    };
    const pageNumbers = getPageNumbers();
    return (
        <div className="pagination-container">
            <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className="pagination-button"> {"<"} </button>
            {pageNumbers.map((number, index) => typeof number === 'number' ? (<button key={index} onClick={() => onPageChange(number)} className={`pagination-button ${currentPage === number ? 'active' : ''}`}>{number}</button>) : (<span key={index} className="pagination-ellipsis">{number}</span>))}
            <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className="pagination-button"> {">"} </button>
        </div>
    );
};

const Spinner = () => (
    <div className="spinner-container">
        <div className="spinner"></div>
    </div>
);

const ManageCollege = () => {
    const navigate = useNavigate();

    // --- State Management ---
    const [colleges, setColleges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // Search State
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedSearchQuery, setDebouncedSearchQuery] = useState(''); // For debouncing

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [itemsPerPage] = useState(5);

    // NEW: Debouncing useEffect for search
    useEffect(() => {
        const timerId = setTimeout(() => {
            setDebouncedSearchQuery(searchQuery);
            setCurrentPage(1); // Reset to page 1 for a new search
        }, 500); // Wait 500ms after user stops typing

        return () => {
            clearTimeout(timerId); // Cleanup timer on re-render
        };
    }, [searchQuery]);

    // MODIFIED: This useEffect now fetches data when page OR search term changes
    useEffect(() => {
        const fetchColleges = async () => {
            try {
                setLoading(true);
                // Pass both the debounced search term and the current page
                const response = await getColleges(currentPage, debouncedSearchQuery);
                
                setColleges(response.data);
                // setTotalPages(response.pagination.totalPages);
                setError(null);
            } catch (err) {
                setError('Failed to fetch colleges. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchColleges();
    }, [currentPage, debouncedSearchQuery]); // <-- Re-fetches on page or search change

    const handleEdit = (id) => navigate(`/admin/college-edit/${id}`);
    const handleDelete = (id) => console.log(`Deleting college with ID: ${id}`);
    
    const indexOfFirstCollege = (currentPage - 1) * itemsPerPage;

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };


    const renderContent = () => {
        // ... (render logic is mostly the same, just remove FilterComponent for now)
        if (loading) return <Spinner />;
        if (error) return <div className="error-message">{error}</div>;

        return (
            <>
                {colleges.length === 0 && !loading ? (
                    <div className="info-message">No colleges match your search.</div>
                ) : (
                    <>
                      {/* Table/Grid rendering as before */}
                       <div className="table-container" style={{ padding: '0px 10px' }}>
                           <div className="college-grid" style={{ gridTemplateColumns: "100px 200px 2fr 2fr 1fr" }}>
                               <div className="grid-header">
                                   <div>Sr. No.</div>
                                   <div>College Logo</div>
                                   <div>College Name</div>
                                   <div>Location</div>
                                   <div>Actions</div>
                               </div>
                               {colleges.map((college, index) => (
                                   <div className="college-card" key={college.cid}>
                                       <div className="card-srno-college" style={{justifyContent:'center'}}>{indexOfFirstCollege + index + 1}</div>
                                       <div className="card-logo-college">
                                           <img src={college.college_logo} alt={`${college.college_name} logo`} className="college-logo-thumbnail" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/60x60/EEE/31343C?text=Logo'; }} />
                                       </div>
                                       <div className="card-name">{college.college_name}</div>
                                       <div className="card-location">{college.city}, {college.state}</div>
                                       <div className="card-actions">
                                           <div className="action-buttons-college">
                                               <button onClick={() => handleEdit(college.cid)} className="action-btn-college edit-btn-college">Edit</button>
                                               <button onClick={() => handleDelete(college.cid)} className="action-btn-college delete-btn-college">Delete</button>
                                           </div>
                                       </div>
                                   </div>
                               ))}
                           </div>
                       </div>
                       <Pagination
                           totalPages={totalPages}
                           currentPage={currentPage}
                           onPageChange={handlePageChange}
                       />
                    </>
                )}
            </>
        );
    };

    return (
        <div className="page-container-college">
            <div className="page-header-college">
                <h2 className="page-title-college">Manage Colleges</h2>
                <div className="search-container-college">
                    <input
                        type="text"
                        className="search-input-college"
                        placeholder="Search by name or city..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)} // Controlled input
                    />
                    <button className="search-name-college"><Search /></button>
                </div>
            </div>
            {renderContent()}
        </div>
    );
};

export default ManageCollege;