// src/pages/LeadsAvailed.jsx

import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { useCollegeAuth } from '../context/CollegeAuthContext';

// Helper function to format dates
const formatDateOnly = (iso) => {
    if (!iso) return '-';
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

// Helper function to get styles for different statuses
const getStatusStyle = (status) => {
    // This style is for "Admission Taken"
    if (status === 'Admission Taken') {
        return {
            backgroundColor: '#dcfce7', // Light green
            color: '#166534', // Dark green
        };
    }
    // Default fallback style
    return {
        backgroundColor: '#f3f4f6', // Light gray
        color: '#374151', // Dark gray
    };
};


const LeadsAvailed = () => { 
    const { college } = useCollegeAuth();
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- State for pagination ---
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [limit] = useState(10); // 10 leads per page

    const fetchLeads = useCallback(async (collegeId) => {
        setLoading(true);
        try {
            // --- We will only fetch leads with status "Admission Taken" ---
            // !! IMPORTANT: If your status is "Admission Taken", change "Admission Taken" here
            const params = {
                page: currentPage,
                limit: limit,
                current_status: "Admission Taken", // <-- HARD-CODED STATUS
                search: null, // No search bar on this page
            };
            
            const body = { college_id: collegeId };

            // Use the same POST route as StudentLead.jsx to get all the data
            const response = await axios.post(
                `http://localhost:3001/api/collegelead`,
                body,
                { params }
            );

            if (response.data && response.data.data) {
                setLeads(response.data.data);
                setTotalCount(response.data.totalCount || 0);
                setTotalPages(response.data.totalPages || 1);
            } else {
                setLeads([]);
                setTotalCount(0);
                setTotalPages(1);
            }
        } catch (err) {
            console.error("Failed to load leads:", err);
            setError('Failed to load availed leads');
        } finally {
            setLoading(false);
        }
    // Re-fetch when college or currentPage changes
    }, [currentPage, limit]); 
    
    useEffect(() => {
        if (college && college.cid) {
            fetchLeads(college.cid);
        } else if (college === null) { 
            setLoading(false);
            setError("Please log in to view this page.");
        }
    }, [college, fetchLeads]);

    
    // --- Pagination Handler ---
    const goToPage = (page) => {
        if (page > 0 && page <= totalPages) {
            setCurrentPage(page);
        }
    };


    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    // --- Style objects ---
    const tableStyles = { width: '100%', borderCollapse: 'collapse', tableLayout: 'auto' };
    const thStyles = { textAlign: 'left', borderBottom: '1px solid #e5e7eb', padding: '12px' };
    const tdStyles = { borderBottom: '1px solid #f3f4f6', padding: '12px', wordWrap: 'break-word' };
    const buttonStyles = { padding: '8px 16px', border: 'none', borderRadius: '4px', backgroundColor: '#007bff', color: 'white', cursor: 'pointer' };
    const paginationStyles = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' };


    return (
        <div style={{ padding: '20px' }}>
            <h1>Admitted Students (Leads Availed)</h1> 
            <p style={{marginBottom: '16px'}}>Total Admitted: {totalCount}</p>
            
            {leads.length === 0 ? (
                <p>No admitted students found.</p>
            ) : (
                <>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={tableStyles}>
                            <thead>
                                <tr>
                                    <th style={thStyles}>Sr. No.</th>
                                    <th style={thStyles}>Student Name</th>
                                    <th style={thStyles}>Email</th>
                                    <th style={thStyles}>Phone</th>
                                    <th style={thStyles}>Course Interested</th>
                                    <th style={thStyles}>Status</th>
                                    <th style={thStyles}>Last Activity</th>
                                </tr>
                            </thead>
                            <tbody>
                                {leads.map((lead, index) => {
                                    const srNo = (currentPage - 1) * limit + index + 1;
                                    const statusStyle = getStatusStyle(lead.current_status);

                                    return (
                                        <tr key={lead.lid}>
                                            <td style={tdStyles}>{srNo}</td>
                                            {/* Use the new fields from the RPC */}
                                            <td style={tdStyles}>{lead.student_name || '-'}</td>
                                            <td style={tdStyles}>{lead.student_email || '-'}</td>
                                            <td style={tdStyles}>{lead.student_phone || '-'}</td>
                                            <td style={tdStyles}>{lead.course_interested || '-'}</td>
                                            <td style={tdStyles}>
                                                <span style={{ 
                                                    ...statusStyle,
                                                    padding: '2px 8px', 
                                                    borderRadius: '12px', 
                                                    fontSize: '0.875rem'
                                                }}>
                                                    {lead.current_status}
                                                </span>
                                            </td>
                                            <td style={tdStyles}>{formatDateOnly(lead.last_activity_at)}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* --- Pagination --- */}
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
        </div>
    );
};

export default LeadsAvailed;