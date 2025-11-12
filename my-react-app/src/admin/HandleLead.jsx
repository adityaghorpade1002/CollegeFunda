import React, { useState, useEffect, useMemo } from 'react';
import { Search, ChevronDown, ChevronUp, FileDown } from 'lucide-react';
import './style/LeadPage.css'; // Reuse the same CSS
import { getCollegeLeads, getAllCollegesBasic } from '../api/Lead'; // Import the new function

// --- Reusable Spinner ---
const Spinner = () => (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '50px' }}>
        <div className="spinner-lead"></div>
    </div>
);

// --- NEW/MODIFIED Lead Detail Modal ---
const CollegeLeadDetailModal = ({ lead, onClose }) => {
    if (!lead) return null;
    return (
        <div className="modal-overlay-lead">
            <div className="modal-content-lead">
                <div className="modal-header-lead">
                    <h2>Lead Details: {lead.name || 'N/A'}</h2>
                    <button onClick={onClose} className="modal-close-btn-lead">&times;</button>
                </div>
                <div className="modal-body-lead">
                    <p><strong>Student Name:</strong> {lead.name || 'N/A'}</p>
                    <p><strong>Email:</strong> {lead.email || 'N/A'}</p>
                    <p><strong>Phone:</strong> {lead.phone || 'N/A'}</p>
                    <p><strong>City:</strong> {lead.city || 'N/A'}</p>
                    <p><strong>Exam Given:</strong> {lead.exam_given || 'N/A'}</p>
                    <p><strong>Percentile:</strong> {lead.percentile || 'N/A'}</p>
                    <p><strong>Current Status:</strong> {lead.current_status || 'N/A'}</p>
                    <p><strong>Last Caller:</strong> {lead.last_caller || 'N/A'}</p>
                    <p><strong>Last Statement:</strong> {lead.last_statement || 'N/A'}</p>
                </div>
                <div className="modal-footer-lead">
                    <button type="button" onClick={onClose} className="btn-cancel-lead">Close</button>
                </div>
            </div>
        </div>
    );
};

// --- List of Statuses ---
const LEAD_STATUSES = [
    'Follow Up', 'Interested', 'Not Interested', 'Did not Receive Call',
    'Not Reachable', 'Switched Off', 'User Busy', 'Cutting the Call',
    'Not Picking', 'Wrong Number', 'Not Eligible', 'Admission Taken',
    'Admission Taken in Another College'
];

// --- NEW College Lead Page Component ---
const HandleLead = () => {
    const [leadsOnPage, setLeadsOnPage] = useState([]);
    const [totalLeadsCount, setTotalLeadsCount] = useState(0);
    const [colleges, setColleges] = useState([]);
    const [loading, setLoading] = useState(false); // Don't load on init
    const [error, setError] = useState(null);

    // --- FILTERS ---
    const [filterCollegeId, setFilterCollegeId] = useState(''); // Empty by default
    const [collegeNameInput, setCollegeNameInput] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 50;
    const [sortConfig, setSortConfig] = useState({ key: 'pushed_at', direction: 'descending' });
    const [viewingLead, setViewingLead] = useState(null);

    // --- 1. Fetch Colleges (runs once) ---
    useEffect(() => {
        const fetchColleges = async () => {
            try {
                const collegesData = await getAllCollegesBasic();
                setColleges(collegesData || []);
            } catch (err) {
                console.error("Error fetching colleges:", err);
                setError(err.message || 'Failed to load colleges.');
            }
        };
        fetchColleges();
    }, []);

    // --- 2. Fetch Leads (runs on filter changes) ---
    useEffect(() => {
        const fetchLeads = async () => {
            // Do not fetch if no college is selected
            if (!filterCollegeId) {
                setLeadsOnPage([]);
                setTotalLeadsCount(0);
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);
            try {
                const leadsResponse = await getCollegeLeads(
                    currentPage,
                    itemsPerPage,
                    filterStatus,
                    filterCollegeId,
                    debouncedSearchTerm
                );
                setLeadsOnPage(leadsResponse.leads || []);
                setTotalLeadsCount(leadsResponse.totalLeads || 0);
            } catch (err) {
                console.error("Error fetching college leads:", err);
                setError(err.message || 'Failed to load lead data.');
            } finally {
                setLoading(false);
            }
        };

        fetchLeads();
    }, [currentPage, filterStatus, filterCollegeId, debouncedSearchTerm]);

    // --- 3. Debounce Search Term ---
    useEffect(() => {
        const timerId = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
            setCurrentPage(1);
        }, 500);
        return () => clearTimeout(timerId);
    }, [searchTerm]);

    // ... (Memoization and Pagination logic is the same) ...
    const sortedLeadsOnPage = useMemo(() => {
        let leads = [...leadsOnPage];
        if (sortConfig.key) {
            leads.sort((a, b) => {
                let aValue = a[sortConfig.key] || '';
                let bValue = b[sortConfig.key] || '';
                if (sortConfig.key === 'pushed_at') {
                    aValue = new Date(aValue); bValue = new Date(bValue);
                } else {
                    aValue = String(aValue).toLowerCase(); bValue = String(bValue).toLowerCase();
                }
                if (aValue < bValue) return sortConfig.direction === 'ascending' ? -1 : 1;
                if (aValue > bValue) return sortConfig.direction === 'ascending' ? 1 : -1;
                return 0;
            });
        }
        return leads;
    }, [leadsOnPage, sortConfig]);

    const totalPages = Math.max(1, Math.ceil(totalLeadsCount / itemsPerPage));
    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(1);
        }
    }, [currentPage, totalPages]);
    const handleCollegeInputChange = (event) => {
        const enteredName = event.target.value;
        setCollegeNameInput(enteredName); // Update the text in the box

        const selectedCollege = colleges.find(c => c.college_name === enteredName);

        if (selectedCollege) {
            // Found a match, set the ID
            if (filterCollegeId !== selectedCollege.cid) {
                setFilterCollegeId(selectedCollege.cid);
                setCurrentPage(1);
            }
        } else {
            // No match (user is typing or cleared input), clear the ID
            if (filterCollegeId !== '') {
                setFilterCollegeId('');
                setCurrentPage(1);
            }
        }
    };
    // --- END OF NEW HANDLER ---
    // --- Event Handlers ---
    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const handleNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
    const handlePrevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));
    const handleViewLead = (lead) => setViewingLead(lead);

    const getSortIndicator = (key) => {
        if (sortConfig.key !== key) return null;
        return sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />;
    };

    // (CSV Export handler removed for simplicity, you can add it back)

    return (
        <div className="lead-page-container-lead">
            <h1 className="page-title-edit-lead">College Lead Dashboard</h1>

            <div className="lead-filters-lead edit-section-lead">

                {/* --- MANDATORY College Filter --- */}
                {/* --- MANDATORY College Filter (REPLACED) --- */}
                <div className="filter-group-lead">
                    <label htmlFor="collegeFilter">Select Your College</label>
                    <input
                        type="text"
                        id="collegeFilter"
                        list="college-list" // Links to the datalist
                        value={collegeNameInput} // Controlled by new state
                        onChange={handleCollegeInputChange} // Use new handler
                        placeholder="Type or select your college..."
                        disabled={colleges.length === 0}
                        style={{ minWidth: '250px' }}
                    />
                    <datalist id="college-list">
                        {colleges.map(college => (
                            <option key={college.cid} value={college.college_name}>
                                {college.college_name} ({college.college_code})
                            </option>
                        ))}
                    </datalist>
                </div>

                {/* --- Search Filter --- */}
                <div className="filter-group-lead">
                    <label htmlFor="searchLeads"><Search size={16} /> Search Leads</label>
                    <input
                        id="searchLeads" type="text" placeholder="Name, email, or phone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ minWidth: '250px' }}
                        disabled={!filterCollegeId} // Disabled until college is selected
                    />
                </div>

                {/* --- NEW Status Filter --- */}
                <div className="filter-group-lead">
                    <label htmlFor="statusFilter">Lead Status</label>
                    <select
                        id="statusFilter" value={filterStatus}
                        onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
                        disabled={!filterCollegeId} // Disabled until college is selected
                    >
                        <option value="all">All (Except New)</option>
                        {LEAD_STATUSES.map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* --- NO PUSH ACTION SECTION --- */}

            <div className="lead-table-container-lead edit-section-lead">
                {loading ? (
                    <Spinner />
                ) : error ? (
                    <div className="error-message-lead">{error}</div>
                ) : !filterCollegeId ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                        Please select a college to view leads.
                    </div>
                ) : (
                    <>
                        <div className="table-responsive-lead">
                            <table className="data-table-edit-lead">
                                <thead>
                                    <tr>
                                        {/* Simplified Table Header */}
                                        <th onClick={() => requestSort('name')} style={{ cursor: 'pointer' }}>Name {getSortIndicator('name')}</th>
                                        <th onClick={() => requestSort('pushed_at')} style={{ cursor: 'pointer' }}>Date Received {getSortIndicator('pushed_at')}</th>
                                        <th onClick={() => requestSort('current_status')} style={{ cursor: 'pointer' }}>Status {getSortIndicator('current_status')}</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sortedLeadsOnPage.length > 0 ? (
                                        sortedLeadsOnPage.map(lead => (
                                            <tr key={lead.lid}>
                                                <td>{lead.name || '-'}</td>
                                                <td>{new Date(lead.pushed_at).toLocaleDateString()}</td>
                                                <td>
                                                    <span className={`college-tag-lead status-${(lead.current_status || 'n/a').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-lead`}>
                                                        {lead.current_status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button onClick={() => handleViewLead(lead)} className="action-btn-edit-lead view-btn-edit-lead" title="View Lead Details">
                                                        View
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr><td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>
                                            {loading ? 'Loading...' : (searchTerm ? 'No leads match your search.' : 'No leads found for this college.')}
                                        </td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="pagination-controls-lead">
                                <span>
                                    Page {currentPage} of {totalPages}
                                    <span style={{ marginLeft: '10px' }}>({totalLeadsCount} leads total)</span>
                                </span>
                                <div>
                                    <button onClick={handlePrevPage} disabled={currentPage === 1 || loading}>Previous</button>
                                    <button onClick={handleNextPage} disabled={currentPage === totalPages || loading}>Next</button>
                                </div>
                            </div>
                        )}
                        {totalPages <= 1 && totalLeadsCount > 0 && (
                            <div className="pagination-controls-lead single-page-lead">
                                <span>Total Leads: {totalLeadsCount}</span>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* --- NEW MODAL --- */}
            {viewingLead && (
                <CollegeLeadDetailModal
                    lead={viewingLead}
                    onClose={() => setViewingLead(null)}
                />
            )}
        </div>
    );
};

export default HandleLead;