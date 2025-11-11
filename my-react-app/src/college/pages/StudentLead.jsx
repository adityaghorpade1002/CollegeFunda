import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useCollegeAuth } from '../context/CollegeAuthContext';
import LeadDetailModal from './LeadDetailModal';

const formatDateOnly = (iso) => {
    // ... (your date function is fine)
    try {
        const d = new Date(iso);
        const day = d.getDate();
        const month = d.toLocaleString('en-US', { month: 'short' });
        const year = d.getFullYear();
        return `${day} ${month}, ${year}`;
    } catch {
        return iso;
    }
};

const StudentLead = () => {
    const { college } = useCollegeAuth();

    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [limit] = useState(10);
    
    // --- (MODIFIED) ---
    // This state now holds the *real* filters for the API
    const [filters, setFilters] = useState({
      current_status: '',
      search: '', // This will be updated by the debouncer
    });

    // --- (NEW) State for the search input's immediate value ---
    const [searchTerm, setSearchTerm] = useState('');
    
    const [selectedLead, setSelectedLead] = useState(null);

    // --- (NEW) useEffect for Debouncing ---
    // This watches the 'searchTerm' state
    useEffect(() => {
        // Set a timer
        const timerId = setTimeout(() => {
            // After 500ms, update the *real* filter state
            setFilters(prev => ({ ...prev, search: searchTerm }));
            setCurrentPage(1); // Reset to page 1 when search changes
        }, 1000); // 1000ms delay

        // Cleanup function: Clear the timer if the user types again
        return () => {
            clearTimeout(timerId);
        };
    }, [searchTerm]); // This effect runs only when 'searchTerm' changes

    // --- (MODIFIED) fetchLeads ---
    // No change to the logic, but its 'filters' dependency
    // will now be updated by the debouncer
    const fetchLeads = useCallback(async (collegeId) => {
        setLoading(true);
        try {
            const params = {
                page: currentPage,
                limit: limit,
                // These keys must match what your *service file* expects
                current_status: filters.current_status || null, 
                search: filters.search || null,
            };
            const body = { college_id: collegeId };

            const response = await axios.post(
                `http://localhost:3001/api/collegelead`,
                body,
                { params }
            );

            if (response.data && response.data.data) {
                setLeads(response.data.data);
                // (Make sure your backend is sending totalCount and totalPages)
                setTotalCount(response.data.totalCount || 0);
                setTotalPages(response.data.totalPages || 1);
            } else {
                setLeads([]);
                setTotalCount(0);
                setTotalPages(1);
            }
        } catch (err) {
            console.error("Failed to load leads:", err);
            setError('Failed to load leads');
        } finally {
            setLoading(false);
        }
    }, [currentPage, limit, filters]); // 'filters' is now a debounced dependency
    
    // This useEffect fires when `fetchLeads` changes (which it does when `filters` changes)
    useEffect(() => {
        if (college && college.cid) {
            fetchLeads(college.cid);
        } else if (college === null) { 
            setLoading(false);
            setError("Please log in to view leads.");
        }
    }, [college, fetchLeads]);

    
    // --- (MODIFIED) We split the filter handler ---
    // This handler is now *only* for the search input
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    // This handler is for the status dropdown
    const handleStatusChange = (e) => {
        setFilters(prev => ({ ...prev, current_status: e.target.value }));
        setCurrentPage(1); // Reset page
    };
    
    const goToPage = (page) => {
        if (page > 0 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const handleViewClick = (lead) => {
        setSelectedLead(lead);
    };

    const handleCloseModal = () => {
        setSelectedLead(null);
    };
    
    const handleActivityAdded = () => {
        if (college && college.cid) {
            fetchLeads(college.cid);
        }
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    // Style objects (no change)
    const tableStyles = { width: '100%', borderCollapse: 'collapse', tableLayout: 'auto' };
    const thStyles = { textAlign: 'left', borderBottom: '1px solid #e5e7eb', padding: '12px' };
    const tdStyles = { borderBottom: '1px solid #f3f4f6', padding: '12px', wordWrap: 'break-word' };
    const filterContainerStyles = { display: 'flex', gap: '16px', marginBottom: '16px', alignItems: 'center' };
    const inputStyles = { padding: '8px', border: '1px solid #ccc', borderRadius: '4px' };
    const buttonStyles = { padding: '8px 16px', border: 'none', borderRadius: '4px', backgroundColor: '#007bff', color: 'white', cursor: 'pointer' };
    const viewButtonStyles = { ...buttonStyles, backgroundColor: '#17a2b8', padding: '6px 12px' };
    const paginationStyles = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Student Leads ({totalCount})</h1>
            
            <div style={filterContainerStyles}>
                {/* --- (MODIFIED) Search Input --- */}
                <input
                    type="text"
                    name="search"
                    placeholder="Search by name..."
                    style={inputStyles}
                    value={searchTerm} // Use the immediate state for value
                    onChange={handleSearchChange} // Use the new handler
                />
                {/* --- (MODIFIED) Status Select --- */}
                <select
                    name="current_status"
                    style={inputStyles}
                    value={filters.current_status} // Use the filter state
                    onChange={handleStatusChange} // Use the new handler
                >
                    <option value="">All Statuses</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Interested">Interested</option>
                    <option value="Did not Receive  Call">Did not Receive Call</option>
                    <option value="Not Interested">Not Interested</option>
                    <option value="Follow Up">Follow Up</option>
                    <option value="Not Reachable">Not Reachable</option>
                    <option value="Switched Off">Switched Off</option>
                    <option value="User Busy">User Busy</option>
                    <option value="Cutting the Call">Cutting The Call</option>
                    <option value="Not Picking">Not Picking</option>
                    <option value="Wrong Number">Wrong Number</option>
                    <option value="Not Eligible">Not Eligible</option>
                    {/* <option value="Admission Taken">Admission Taken</option> */}
                    
                </select>
            </div>

            {leads.length === 0 ? (
                <p>No leads found.</p>
            ) : (
                <>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={tableStyles}>
                            <thead>
                                <tr>
                                    <th style={thStyles}>Sr. No.</th>
                                    <th style={thStyles}>Created</th>
                                    <th style={thStyles}>Student Name</th>
                                    <th style={thStyles}>Status</th>
                                    <th style={thStyles}>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leads.map((lead, index) => {
                                    const srNo = (currentPage - 1) * limit + index + 1;
                                    return (
                                        <tr key={lead.lid}>
                                            <td style={tdStyles}>{srNo}</td>
                                            <td style={tdStyles}>{formatDateOnly(lead.created_at)}</td>
                                            <td style={tdStyles}>{lead.student_name || 'N/A'}</td> 
                                            <td style={tdStyles}>{lead.current_status || '-'}</td>
                                            <td style={tdStyles}>
                                                <button 
                                                    style={viewButtonStyles}
                                                    onClick={() => handleViewClick(lead)}
                                                >
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    <div style={paginationStyles}>
                        <button
                            style={buttonStyles}
                            onClick={() => goToPage(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </button>
                        <span>
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            style={buttonStyles}
                            onClick={() => goToPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            Next
                        </button>
                    </div>
                </>
            )}

            {selectedLead && (
                <LeadDetailModal 
                    lead={selectedLead} 
                    onClose={handleCloseModal}
                    onActivityAdded={handleActivityAdded}
                />
            )}
        </div>
    );
};

export default StudentLead;