import React, { useState, useEffect, useMemo } from 'react';
import { Send, Search, ChevronDown, ChevronUp, FileDown } from 'lucide-react';
import './style/LeadPage.css'; // Import the CSS file

// --- 1. IMPORT YOUR REAL API FUNCTIONS ---
import { getAdminLeads, pushLeadsToCollege ,getAllCollegesBasic} from '../api/Lead'; // Adjust path as needed


const Spinner = () => (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '50px' }}>
        <div className="spinner-lead"></div>
    </div>
);

const LeadDetailModal = ({ lead, onClose, colleges }) => {
    if (!lead) return null;
    return (
        <div className="modal-overlay-lead">
            <div className="modal-content-lead">
                <div className="modal-header-lead">
                    <h2>Lead Details: {lead.name || 'N/A'}</h2>
                    <button onClick={onClose} className="modal-close-btn-lead">&times;</button>
                </div>
                <div className="modal-body-lead">
                    <p><strong>Lead ID (lid):</strong> {lead.lid || 'N/A'}</p> {/* Displaying lid */}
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
    const [leadsOnPage, setLeadsOnPage] = useState([]); // Renamed from allLeads
    const [totalLeadsCount, setTotalLeadsCount] = useState(0);
    const [colleges, setColleges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- FILTER & SELECTION STATE ---
    const [filterStatus, setFilterStatus] = useState('unpushed');
    const [filterCollegeId, setFilterCollegeId] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedLeads, setSelectedLeads] = useState(new Set());
    const [pushCollegeId, setPushCollegeId] = useState('');
    const [isPushing, setIsPushing] = useState(false);

    // --- PAGINATION STATE ---
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 50; // Set items per page

    // --- SORTING STATE ---
    const [sortConfig, setSortConfig] = useState({ key: 'pushed_at', direction: 'descending' }); // Default sort by push date

    // --- VIEW DETAILS MODAL STATE ---
    const [viewingLead, setViewingLead] = useState(null);

    // --- DATA FETCHING ---
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                // --- Pass all filters, search, sort?, and pagination params ---
                // NOTE: Sorting parameters are not yet passed in this example.
                //       You would add sortKey=sortConfig.key & sortDir=sortConfig.direction
                const leadsResponse = await getAdminLeads(
                    currentPage,
                    itemsPerPage,
                    filterStatus,
                    filterCollegeId,
                    searchTerm
                    // Add sort parameters here if backend supports them
                );
                const collegesData = await getAllCollegesBasic();

                setLeadsOnPage(leadsResponse.leads || []);
                setTotalLeadsCount(leadsResponse.totalLeads || 0);
                setColleges(collegesData || []);

                if (collegesData && collegesData.length > 0 && !pushCollegeId) {
                    setPushCollegeId(collegesData[0].cid);
                }

            } catch (err) {
                console.error("Error fetching data:", err);
                setError(err.message || 'Failed to load data. Please refresh.');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    // Refetch whenever these change
    }, [currentPage, filterStatus, filterCollegeId, searchTerm, pushCollegeId]);

    // --- DERIVED STATE (Sorting - applied to current page data) ---
    const sortedLeadsOnPage = useMemo(() => {
        let leads = [...leadsOnPage]; // Start with data for the current page
        if (sortConfig.key) {
             leads.sort((a, b) => {
                 let aValue = a[sortConfig.key] || '';
                 let bValue = b[sortConfig.key] || '';

                 // Handle date sorting specifically if needed
                 if (sortConfig.key === 'pushed_at') {
                    aValue = new Date(aValue);
                    bValue = new Date(bValue);
                 } else {
                    // Fallback to string comparison
                    aValue = String(aValue).toLowerCase();
                    bValue = String(bValue).toLowerCase();
                 }

                 if (aValue < bValue) return sortConfig.direction === 'ascending' ? -1 : 1;
                 if (aValue > bValue) return sortConfig.direction === 'ascending' ? 1 : -1;
                 return 0;
             });
        }
        return leads;
    }, [leadsOnPage, sortConfig]);


    // --- PAGINATION LOGIC (using total count from API) ---
    const totalPages = Math.max(1, Math.ceil(totalLeadsCount / itemsPerPage));

     // Effect to reset page if filters result in current page being invalid
     useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(1); // Reset to page 1 if current page exceeds total
        }
    }, [currentPage, totalPages]);


    // --- EVENT HANDLERS ---
    const handleSelectAll = (e) => {
        // Operates only on the currently visible (sorted) leads
        if (e.target.checked) {
            const currentPageIds = new Set(sortedLeadsOnPage.map(lead => lead.id));
            setSelectedLeads(prev => new Set([...prev, ...currentPageIds]));
        } else {
            const currentPageIds = sortedLeadsOnPage.map(lead => lead.id);
            setSelectedLeads(prev => {
                const newSet = new Set(prev);
                currentPageIds.forEach(id => newSet.delete(id));
                return newSet;
            });
        }
    };

    const handleSelectLead = (leadId) => {
        setSelectedLeads(prevSelected => {
            const newSelected = new Set(prevSelected);
            if (newSelected.has(leadId)) newSelected.delete(leadId);
            else newSelected.add(leadId);
            return newSelected;
        });
    };

    const handlePushLeads = async () => {
        if (selectedLeads.size === 0 || !pushCollegeId) return;
        const collegeName = colleges.find(c => String(c.cid) === String(pushCollegeId))?.college_name;
        if (!window.confirm(`Push ${selectedLeads.size} selected leads to ${collegeName}? This only pushes leads not already sent to this college.`)) return;

        setIsPushing(true);
        try {
            const leadIdsToPush = Array.from(selectedLeads);
            const result = await pushLeadsToCollege({ // Call real API
                collegeId: pushCollegeId,
                studentIds: leadIdsToPush
            });

            // --- Correctly merge ONLY the newly pushed leads ---
            if (result.success && result.updatedLeads && result.updatedLeads.length > 0) {
                 // Create a map of the newly pushed leads for quick lookup
                 const newlyPushedMap = new Map(result.updatedLeads.map(l => [l.id, l]));

                 setLeadsOnPage(prevPageLeads =>
                    prevPageLeads.map(lead => {
                        // Check if this lead on the current page was one of the newly pushed ones
                        if (newlyPushedMap.has(lead.id)) {
                             const update = newlyPushedMap.get(lead.id);
                             // Update its pushed_to_colleges and status_per_college
                             const newPushedSet = new Set([...lead.pushed_to_colleges, ...update.pushed_to_colleges]);
                             const newStatus = { ...lead.status_per_college, ...update.status_per_college };
                             return { ...lead, pushed_to_colleges: Array.from(newPushedSet), status_per_college: newStatus };
                        }
                        return lead; // Otherwise, keep the lead as it was
                    })
                );
                // Optionally refetch to ensure data consistency, especially if filters change
                // await fetchData(); // You might need to turn fetchData into a useCallback
            }

            setSelectedLeads(new Set()); // Clear selection
            alert(result.message || `${result.updatedLeads.length} new leads pushed successfully!`);

        } catch (err) {
            console.error("Error pushing leads:", err);
            alert(err.message || "An error occurred while pushing leads.");
        } finally {
            setIsPushing(false);
        }
    };

    const requestSort = (key) => {
        // If implementing backend sorting, trigger API refetch here.
        // For frontend sorting of the current page:
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const handleNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
    const handlePrevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));
    const handleViewLead = (lead) => setViewingLead(lead);

    const handleExportCsv = () => {
        // Exports the currently visible (sorted) page data
        const leadsToExport = sortedLeadsOnPage;
        if (leadsToExport.length === 0) return alert("No leads to export in the current view.");

        const headers = ["Student ID", "Lead ID", "Name", "Email", "Phone", "College Code", "College Name", "Status", "Pushed At"];
        const rows = leadsToExport.flatMap(lead => {
            // Create a row for each college the lead was pushed to (if filtering by 'all' or 'pushed')
            // Or just show the lead once if 'unpushed'
            if (lead.pushed_to_colleges && lead.pushed_to_colleges.length > 0) {
                 return lead.pushed_to_colleges.map(cid => {
                     const college = colleges.find(c => c.cid === cid);
                     const status = lead.status_per_college[cid] || 'N/A';
                     return [
                         lead.id, lead.lid, `"${(lead.name || '').replace(/"/g, '""')}"`,
                         lead.email || '', lead.phone || '',
                         college?.college_code || `ID:${cid}`,
                         `"${(college?.college_name || '').replace(/"/g, '""')}"`,
                         status,
                         lead.pushed_at ? new Date(lead.pushed_at).toLocaleString() : '' // Format date
                     ];
                 });
            } else {
                 // For 'unpushed' leads
                 return [[
                     lead.id, lead.lid || '', `"${(lead.name || '').replace(/"/g, '""')}"`,
                     lead.email || '', lead.phone || '',
                     'N/A', 'N/A', 'New', '' // Default values for unpushed
                 ]];
            }
        });


        const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
        const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");

        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", `leads_export_page${currentPage}_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } else {
            alert("CSV export not supported.");
        }
    };

    // Check if all leads *on the current page* are selected
    const isCurrentPageAllSelected = sortedLeadsOnPage.length > 0 && sortedLeadsOnPage.every(lead => selectedLeads.has(lead.id));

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
                        // Trigger refetch on change (debouncing recommended for real app)
                        onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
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
                <div className="filter-group-lead">
                    <label htmlFor="collegeFilter">Filter by College</label>
                    <select
                        id="collegeFilter" value={filterCollegeId}
                        onChange={(e) => { setFilterCollegeId(e.target.value); setCurrentPage(1); }}
                    >
                        <option value="all">Any College</option>
                        {colleges.map(college => (
                            <option key={college.cid} value={college.cid}>{college.college_name}</option>
                        ))}
                    </select>
                </div>
                <div className="filter-group-lead">
                    <button className="export-button-lead" onClick={handleExportCsv} title="Export current view to CSV">
                        <FileDown size={16} /> Export View
                    </button>
                </div>
            </div>

            <div className="lead-push-action-lead edit-section-lead">
                <div className="push-group-lead">
                    <label htmlFor="pushCollege">Push {selectedLeads.size} Selected Leads to:</label>
                    <select
                        id="pushCollege" value={pushCollegeId} onChange={(e) => setPushCollegeId(e.target.value)}
                        disabled={!colleges || colleges.length === 0 || isPushing}
                    >
                        {!colleges || colleges.length === 0 ? <option value="">Loading colleges...</option> : null}
                        {colleges.map(college => (
                            <option key={college.cid} value={college.cid}>{college.college_name}</option>
                        ))}
                    </select>
                    <button
                        className="push-button-lead" onClick={handlePushLeads}
                        disabled={isPushing || selectedLeads.size === 0 || !pushCollegeId}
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
                                    <tr>
                                        <th><input type="checkbox" onChange={handleSelectAll} checked={isCurrentPageAllSelected} title="Select/Deselect all on this page"/></th>
                                        {/* Added 'pushed_at' to sort options */}
                                        <th onClick={() => requestSort('name')} style={{ cursor: 'pointer' }}>Name {getSortIndicator('name')}</th>
                                        <th onClick={() => requestSort('email')} style={{ cursor: 'pointer' }}>Email {getSortIndicator('email')}</th>
                                        <th onClick={() => requestSort('phone')} style={{ cursor: 'pointer' }}>Phone {getSortIndicator('phone')}</th>
                                        <th onClick={() => requestSort('pushed_at')} style={{ cursor: 'pointer' }}>Pushed To (Status) {getSortIndicator('pushed_at')}</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sortedLeadsOnPage.length > 0 ? (
                                        sortedLeadsOnPage.map(lead => ( // Use sortedLeadsOnPage
                                            <tr key={lead.id + '-' + (lead.pushed_to_colleges.join('-') || 'new')}> {/* More unique key */}
                                                <td><input type="checkbox" checked={selectedLeads.has(lead.id)} onChange={() => handleSelectLead(lead.id)} /></td>
                                                <td>{lead.name || '-'}</td>
                                                <td>{lead.email || '-'}</td>
                                                <td>{lead.phone || '-'}</td>
                                                <td className="pushed-colleges-cell-lead">
                                                    {(lead.pushed_to_colleges || []).length > 0
                                                        ? lead.pushed_to_colleges.map(cid => {
                                                            const college = colleges.find(c => c.cid === cid);
                                                            const status = lead.status_per_college[cid] || 'N/A';
                                                            return (
                                                                <span key={cid} className={`college-tag-lead status-${status.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-lead`} title={`${college ? college.college_name : `ID: ${cid}`} - ${status} (${new Date(lead.pushed_at).toLocaleDateString()})`}>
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