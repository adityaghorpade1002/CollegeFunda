import React, { useState, useEffect, useMemo } from 'react';
import { Send, Search, ChevronDown, ChevronUp, FileDown } from 'lucide-react';
import './style/LeadPage.css'; // Import the CSS file

// --- IMPORT YOUR REAL API FUNCTIONS ---
import { getAdminLeads, pushLeadsToCollege, getAllCollegesBasic } from '../api/Lead'; // Adjust path as needed

const Spinner = () => (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '50px' }}>
        <div className="spinner-lead"></div>
    </div>
);

const LeadDetailModal = ({ lead, onClose, colleges }) => {
    // ... (LeadDetailModal component remains the same)
    if (!lead) return null;
    return (
        <div className="modal-overlay-lead">
            <div className="modal-content-lead">
                <div className="modal-header-lead">
                    <h2>Lead Details: {lead.name || 'N/A'}</h2>
                    <button onClick={onClose} className="modal-close-btn-lead">&times;</button>
                </div>
                <div className="modal-body-lead">
                    <p><strong>Lead ID (lid):</strong> {lead.lid || 'N/A'}</p>
                    <p><strong>Student ID (id):</strong> {lead.id || 'N/A'}</p>
                    <p><strong>Email:</strong> {lead.email || 'N/A'}</p>
                    <p><strong>Phone:</strong> {lead.phone || 'N/A'}</p>
                    <p><strong>Pushed To:</strong></p>
                    <ul className="lead-modal-college-list-lead">
                        {lead.pushed_to_colleges && lead.pushed_to_colleges.length > 0 ? (
                            lead.pushed_to_colleges.map(cid => {
                                const college = colleges.find(c => c.cid === cid);
                                const status = lead.status_per_college[cid] || 'N/A';
                                return (
                                    <li key={cid}>
                                        {college ? college.college_name : `College ID ${cid}`}
                                        <span className={`college-tag-lead status-${status.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-lead modal-status-tag-lead`}>
                                            {status}
                                        </span>
                                    </li>
                                );
                            })
                        ) : (
                            <li>Not pushed yet</li>
                        )}
                    </ul>
                    <p style={{ marginTop: '15px', fontStyle: 'italic', color: '#666' }}>
                        (More student details and activity history can be added here)
                    </p>
                </div>
                <div className="modal-footer-lead">
                    <button type="button" onClick={onClose} className="btn-cancel-lead">Close</button>
                </div>
            </div>
        </div>
    );
};


const LeadPage = () => {
    // --- STATE ---
    const [leadsOnPage, setLeadsOnPage] = useState([]);
    const [totalLeadsCount, setTotalLeadsCount] = useState(0);
    const [colleges, setColleges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- FILTER & SELECTION STATE ---
    const [filterStatus, setFilterStatus] = useState('unpushed');
    // Removed filterCollegeId state
    // const [filterCollegeId, setFilterCollegeId] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedLeads, setSelectedLeads] = useState(new Set());
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm); // <-- ADD THIS
    const [pushCollegeId, setPushCollegeId] = useState(''); // Stores the ID of the selected college
    const [pushCollegeNameInput, setPushCollegeNameInput] = useState(''); // Stores the text in the input field
    const [isPushing, setIsPushing] = useState(false);

    // --- PAGINATION STATE ---
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 50;

    // --- SORTING STATE ---
    const [sortConfig, setSortConfig] = useState({ key: 'pushed_at', direction: 'descending' });

    // --- VIEW DETAILS MODAL STATE ---
    const [viewingLead, setViewingLead] = useState(null);
    // --- DATA FETCHING (Colleges) ---
    useEffect(() => {
        const fetchColleges = async () => {
            try {
                const collegesData = await getAllCollegesBasic();
                setColleges(collegesData || []);

                // Set default *only if* no college is selected (on initial load)
                // if (collegesData && collegesData.length > 0 && !pushCollegeId) {
                // setPushCollegeId(collegesData[0].cid);
                // setPushCollegeNameInput(collegesData[0].college_name);
                // }
            } catch (err) {
                console.error("Error fetching colleges:", err);
                setError(err.message || 'Failed to load colleges.');
            }
        };
        fetchColleges();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // <-- Empty dependency array. This runs ONCE on mount.
    // --- DATA FETCHING ---
    // --- DATA FETCHING (Leads) ---
    useEffect(() => {
        const fetchLeads = async () => {
            setLoading(true);
            setError(null);
            try {
                const collegeIdToFilter = pushCollegeId || '';

                const leadsResponse = await getAdminLeads(
                    currentPage, itemsPerPage, filterStatus, collegeIdToFilter, debouncedSearchTerm
                );

                setLeadsOnPage(leadsResponse.leads || []);
                setTotalLeadsCount(leadsResponse.totalLeads || 0);

                // --- REMOVED ALL THE LOGIC THAT SETS pushCollegeNameInput ---
                // This was the cause of your problem.

            } catch (err) {
                console.error("Error fetching data:", err);
                setError(err.message || 'Failed to load data. Please refresh.');
            } finally {
                setLoading(false);
            }
        };

        // We only fetch leads if the college list has been populated
        // or if no college is selected.
        if (colleges.length > 0 || !pushCollegeId) {
            fetchLeads();
        }

        // This effect now correctly re-runs when filters change
    }, [currentPage, filterStatus, debouncedSearchTerm, pushCollegeId, colleges]); // Add 'colleges'

    // ... (after your pagination useEffect)

    // --- DEBOUNCE EFFECT for Search Term ---
    useEffect(() => {
        // Set a timer to update the debounced search term
        const timerId = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
            // Reset to page 1 when a new search is triggered
            setCurrentPage(1);
        }, 1000); // 500ms delay. Change to 3000 for 3 seconds.

        // Cleanup: Clear the timer if the user types again
        return () => {
            clearTimeout(timerId);
        };
    }, [searchTerm]); // This effect runs every time the user types
    // --- DERIVED STATE (Sorting) ---
    const sortedLeadsOnPage = useMemo(() => {
        // ... (Sorting logic remains the same)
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

    // --- PAGINATION LOGIC ---
    const totalPages = Math.max(1, Math.ceil(totalLeadsCount / itemsPerPage));
    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(1);
        }
    }, [currentPage, totalPages]);

    // --- EVENT HANDLERS ---
    const handleSelectAll = (e) => {
        // ... (Select all logic remains the same)
        if (e.target.checked) {
            const currentPageIds = new Set(sortedLeadsOnPage.map(lead => lead.lid));
            setSelectedLeads(prev => new Set([...prev, ...currentPageIds]));
        } else {
            const currentPageIds = sortedLeadsOnPage.map(lead => lead.lid);
            setSelectedLeads(prev => {
                const newSet = new Set(prev);
                currentPageIds.forEach(id => newSet.delete(id));
                return newSet;
            });
        }
    };

    const handleSelectLead = (leadId) => {
        // ... (Select individual logic remains the same)
        setSelectedLeads(prevSelected => {
            const newSelected = new Set(prevSelected);
            if (newSelected.has(leadId)) newSelected.delete(leadId);
            else newSelected.add(leadId);
            return newSelected;
        });
    };

    // --- NEW: Handler for the searchable push college input ---
    // --- UPDATED: Handler for the searchable push college input ---
    const handlePushCollegeInputChange = (event) => {
        const enteredName = event.target.value;
        setPushCollegeNameInput(enteredName); // Update the input field text

        // Find the college that matches the entered name
        const selectedCollege = colleges.find(college => college.college_name === enteredName);

        // If a match is found, update the pushCollegeId state
        if (selectedCollege) {
            // --- THIS IS THE LOGIC YOU WANT ---
            // Check if this is a *new* selection
            if (pushCollegeId !== selectedCollege.cid) {
                setPushCollegeId(selectedCollege.cid);

                // --- CALL YOUR NEW FUNCTION HERE ---
                onCollegeSelected(selectedCollege.cid);
            }
        } else {
            // If no exact match (user is typing or entered invalid name), clear the ID
            if (pushCollegeId !== '') {
                setPushCollegeId('');
            }
        }
    };


    const handlePushLeads = async () => {
        if (selectedLeads.size === 0) {
            alert("Please select at least one lead.");
            return;
        }

        // This button will now update leads to 'Follow-up'
        // It IGNORES the college dropdown, as you requested.
        const newStatus = 'Follow Up';

        if (!window.confirm(`Update ${selectedLeads.size} selected leads to "${newStatus}"?`)) return;

        setIsPushing(true);
        try {
            // 1. Get the LIDs directly from state.
            const leadIdsToUpdate = Array.from(selectedLeads);

            // 2. Call the new bulk update function
            const result = await pushLeadsToCollege({
                leadId: leadIdsToUpdate,
                newStatus: newStatus
            });

            // 3. Update the state on the page
            if (result.success && result.leads && result.leads.length > 0) {

                const updatedLeadsMap = new Map(result.leads.map(l => [l.lid, l]));

                // This logic updates the leads on your page instantly
                setLeadsOnPage(prevPageLeads =>
                    prevPageLeads.map(lead => {
                        if (updatedLeadsMap.has(lead.lid)) {
                            // Get the update from the map
                            const update = updatedLeadsMap.get(lead.lid);

                            // Update this lead's status
                            const newStatusObject = { ...lead.status_per_college, [update.cid]: update.current_status };

                            return {
                                ...lead,
                                status_per_college: newStatusObject,
                                current_status: update.current_status // In case you use this field
                            };
                        }
                        return lead;
                    })
                );
            }

            setSelectedLeads(new Set());
            alert(result.message || `Successfully updated ${result.leads.length} leads.`);

        } catch (err) {
            console.error("Error updating leads:", err);
            alert(err.message || "An error occurred while updating leads.");
        } finally {
            setIsPushing(false);
        }
    };

    const requestSort = (key) => {
        // ... (Sorting logic remains the same)
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };
    // Add this new function inside your LeadPage component
    const onCollegeSelected = async (collegeId) => {
        // This is the function you asked for.
        // The collegeId is passed in.
        console.log("A valid college was selected. ID:", collegeId);

        // --- MAKE YOUR NEW API CALL HERE ---
        // Example:
        // try {
        //   const details = await getCollegeDetailsById(collegeId);
        //   setSomeOtherState(details);
        // } catch (err) {
        //   console.error("Failed to fetch college details", err);
        // }
    };
    const handleNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
    const handlePrevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));
    const handleViewLead = (lead) => setViewingLead(lead);
    const handleExportCsv = () => {
        // ... (Export CSV logic remains the same)
        const leadsToExport = sortedLeadsOnPage;
        if (leadsToExport.length === 0) return alert("No leads to export in the current view.");
        const headers = ["Student ID", "Lead ID", "Name", "Email", "Phone", "College Code", "College Name", "Status", "Pushed At"];
        const rows = leadsToExport.flatMap(lead => { /* ... mapping logic ... */
            if (lead.pushed_to_colleges && lead.pushed_to_colleges.length > 0) {
                return lead.pushed_to_colleges.map(cid => { /* ... pushed lead row data ... */
                    const college = colleges.find(c => c.cid === cid);
                    const status = lead.status_per_college[cid] || 'N/A';
                    return [
                        lead.id, lead.lid, `"${(lead.name || '').replace(/"/g, '""')}"`,
                        lead.email || '', lead.phone || '',
                        college?.college_code || `ID:${cid}`, `"${(college?.college_name || '').replace(/"/g, '""')}"`,
                        status, lead.pushed_at ? new Date(lead.pushed_at).toLocaleString() : ''
                    ];
                });
            } else {
                return [[ /* ... unpushed lead row data ... */
                    lead.id, lead.lid || '', `"${(lead.name || '').replace(/"/g, '""')}"`,
                    lead.email || '', lead.phone || '', 'N/A', 'N/A', 'New', ''
                ]];
            }
        });
        const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
        const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        if (link.download !== undefined) { /* ... download logic ... */
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", `leads_export_page${currentPage}_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } else { alert("CSV export not supported."); }
    };


    const isCurrentPageAllSelected = sortedLeadsOnPage.length > 0 && sortedLeadsOnPage.every(lead => selectedLeads.has(lead.lid));
    const getSortIndicator = (key) => {
        if (sortConfig.key !== key) return null;
        return sortConfig.direction === 'ascending' ? <ChevronUp size={16} /> : <ChevronDown size={16} />;
    };

    return (
        <div className="lead-page-container-lead">
            <h1 className="page-title-edit-lead">Manage Leads</h1>

            <div className="lead-filters-lead edit-section-lead">
                <div className="filter-group-lead">
                    <label htmlFor="searchLeads"><Search size={16} /> Search Leads</label>
                    <input
                        id="searchLeads" type="text" placeholder="Name, email, or phone..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)} // <-- SIMPLIFIED
                        style={{ minWidth: '250px' }}
                    />
                </div>
                <div className="filter-group-lead">
                    <label htmlFor="statusFilter">Lead Status</label>
                    <select
                        id="statusFilter" value={filterStatus}
                        onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
                    >
                        <option value="unpushed">Unpushed (New)</option>
                        <option value="pushed">Pushed (Any Status)</option>
                        <option value="all">All Leads (DB)</option>
                    </select>
                </div>

                {/* --- REMOVED College Filter --- */}
                {/*
                <div className="filter-group-lead">
                    <label htmlFor="collegeFilter">Filter by College</label>
                    <select ... > ... </select>
                </div>
                */}

                <div className="filter-group-lead">
                    <button className="export-button-lead" onClick={handleExportCsv} title="Export current view to CSV">
                        <FileDown size={16} /> Export View
                    </button>
                </div>
            </div>

            <div className="lead-push-action-lead edit-section-lead">
                <div className="push-group-lead">
                    <label htmlFor="pushCollegeInput">Push {selectedLeads.size} Selected Leads to:</label>

                    {/* --- REPLACED Select with Input + Datalist --- */}
                    <input
                        type="text"
                        id="pushCollegeInput"
                        list="college-list" // Link to datalist
                        value={pushCollegeNameInput} // Controlled input using name state
                        onChange={handlePushCollegeInputChange} // Use the new handler
                        placeholder="Type or select college..."
                        disabled={!colleges || colleges.length === 0 || isPushing}
                        style={{ minWidth: '250px' }} // Added styling for consistency
                    />
                    <datalist id="college-list">
                        {!colleges || colleges.length === 0 ? <option value="">Loading colleges...</option> : null}
                        {colleges.map(college => (
                            <option key={college.cid} value={college.college_name}>
                                {college.college_code ? `${college.college_name} (${college.college_code})` : college.college_name}
                            </option>
                        ))}
                    </datalist>

                    <button
                        className="push-button-lead" onClick={handlePushLeads}
                        disabled={isPushing || selectedLeads.size === 0 || !pushCollegeId} // Still disable based on ID
                    >
                        <Send size={16} />
                        {isPushing ? 'Pushing...' : `Push (${selectedLeads.size})`}
                    </button>
                </div>
            </div>

            <div className="lead-table-container-lead edit-section-lead">
                {loading ? (
                    <Spinner />
                ) : error ? (
                    <div className="error-message-lead">{error}</div>
                ) : (
                    <>
                        <div className="table-responsive-lead">
                            <table className="data-table-edit-lead">
                                <thead>
                                    {/* ... (Table Header remains the same) ... */}
                                    <tr>
                                        <th><input type="checkbox" onChange={handleSelectAll} checked={isCurrentPageAllSelected} title="Select/Deselect all on this page" /></th>
                                        <th onClick={() => requestSort('name')} style={{ cursor: 'pointer' }}>Name {getSortIndicator('name')}</th>
                                        <th onClick={() => requestSort('email')} style={{ cursor: 'pointer' }}>Email {getSortIndicator('email')}</th>
                                        <th onClick={() => requestSort('phone')} style={{ cursor: 'pointer' }}>Phone {getSortIndicator('phone')}</th>
                                        <th onClick={() => requestSort('pushed_at')} style={{ cursor: 'pointer' }}>Pushed To (Status) {getSortIndicator('pushed_at')}</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sortedLeadsOnPage.length > 0 ? (
                                        sortedLeadsOnPage.map(lead => (
                                            <tr key={lead.lid + '-' + (lead.pushed_to_colleges.join('-') || 'new')}>
                                                <td><input type="checkbox" checked={selectedLeads.has(lead.lid)} onChange={() => handleSelectLead(lead.lid)} /></td>
                                                <td>{lead.name || '-'}</td>
                                                <td>{lead.email || '-'}</td>
                                                <td>{lead.phone || '-'}</td>
                                                <td className="pushed-colleges-cell-lead">
                                                    {/* ... (Status Tag logic remains the same) ... */}
                                                    {(lead.pushed_to_colleges || []).length > 0
                                                        ? lead.pushed_to_colleges.map(cid => {
                                                            const college = colleges.find(c => c.cid === cid);
                                                            const status = lead.status_per_college[cid] || 'N/A';
                                                            return (
                                                                <span key={cid} className={`college-tag-lead status-${status.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-lead`} title={`${college ? college.college_name : `ID: ${cid}`} - ${status} (${lead.pushed_at ? new Date(lead.pushed_at).toLocaleDateString() : ''})`}>
                                                                    {college ? college.college_code : `ID: ${cid}`} ({status})
                                                                </span>
                                                            );
                                                        })
                                                        : <span className="status-new-lead">New</span>
                                                    }
                                                </td>
                                                <td>
                                                    <button onClick={() => handleViewLead(lead)} className="action-btn-edit-lead view-btn-edit-lead" title="View Lead Details">
                                                        View
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr><td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>
                                            {loading ? 'Loading...' : (searchTerm ? 'No leads match your search.' : 'No leads match your filters.')}
                                        </td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* ... (Pagination Controls remain the same) ... */}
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

            {viewingLead && (
                <LeadDetailModal
                    lead={viewingLead}
                    colleges={colleges}
                    onClose={() => setViewingLead(null)}
                />
            )}
        </div>
    );
};

export default LeadPage;