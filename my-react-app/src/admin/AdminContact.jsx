// File: src/pages/AdminContacts.jsx

import React, { useState, useEffect } from 'react';
import { getContactMessages, markMessageAsRead } from '../api/Contact'; // Adjust path
import { ChevronDown, Mail, MailOpen, Eye } from 'lucide-react';
// You'll need a simple CSS file for this.
// I'll reuse some of your 'LeadPage.css' class names
import './style/LeadPage.css'; 
import './style/AdminContact.css'; // A new CSS file for specific styles

// --- Reusable Spinner ---
const Spinner = () => (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '50px' }}>
        <div className="spinner-lead"></div>
    </div>
);

// --- The Main Component ---
const AdminContact = () => {
    const [messages, setMessages] = useState([]);
    const [totalMessages, setTotalMessages] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- FILTERS ---
    const [filter, setFilter] = useState('unread'); // Default to 'unread'
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    
    // --- State for accordion ---
    const [openMessageId, setOpenMessageId] = useState(null);

    // --- 1. Fetch Messages ---
    useEffect(() => {
        const fetchMessages = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await getContactMessages(filter, currentPage, itemsPerPage);
                setMessages(response.messages || []);
                setTotalMessages(response.totalMessages || 0);
            } catch (err) {
                setError(err.message || 'Failed to load messages.');
            } finally {
                setLoading(false);
            }
        };
        fetchMessages();
    }, [filter, currentPage]);

    // --- 2. Handle Mark as Read ---
    const handleMarkAsRead = async (id) => {
        try {
            await markMessageAsRead(id);
            // Update the state optimistically
            setMessages(prevMessages =>
                prevMessages.map(msg =>
                    msg.id === id ? { ...msg, is_read: true } : msg
                )
            );
        } catch (err) {
            alert(`Error: ${err.message}`);
        }
    };
    
    // --- 3. Toggle Accordion ---
    const toggleMessage = (id) => {
        setOpenMessageId(prevId => (prevId === id ? null : id));
    };

    // --- Pagination Logic ---
    const totalPages = Math.max(1, Math.ceil(totalMessages / itemsPerPage));
    const handleNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
    const handlePrevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

    return (
        <div className="lead-page-container-lead">
            <h1 className="page-title-edit-lead">Contact Form Inbox</h1>

            {/* --- FILTERS --- */}
            <div className="lead-filters-lead edit-section-lead">
                <div className="filter-group-lead">
                    <label htmlFor="statusFilter">Filter Messages</label>
                    <select
                        id="statusFilter"
                        value={filter}
                        onChange={(e) => { setFilter(e.target.value); setCurrentPage(1); }}
                    >
                        <option value="unread">Unread</option>
                        <option value="read">Read</option>
                        <option value="all">All Messages</option>
                    </select>
                </div>
            </div>

            {/* --- MESSAGES LIST --- */}
            <div className="admin-contacts-list edit-section-lead">
                {loading ? (
                    <Spinner />
                ) : error ? (
                    <div className="error-message-lead">{error}</div>
                ) : messages.length === 0 ? (
                    <div className="no-messages-notice">No {filter} messages found.</div>
                ) : (
                    messages.map(msg => (
                        <div key={msg.id} className="contact-message-item">
                            
                            {/* --- Message Header (Clickable) --- */}
                            <div 
                                className={`contact-header ${msg.is_read ? 'is-read' : 'is-unread'}`}
                                onClick={() => toggleMessage(msg.id)}
                            >
                                <div className="contact-icon">
                                    {msg.is_read ? <MailOpen size={20} /> : <Mail size={20} />}
                                </div>
                                <div className="contact-sender">
                                    <strong>{msg.name}</strong>
                                    <span>{msg.email}</span>
                                </div>
                                <div className="contact-subject">
                                    {msg.subject || '(No Subject)'}
                                </div>
                                <div className="contact-date">
                                    {new Date(msg.created_at).toLocaleDateString()}
                                </div>
                                <div className="contact-chevron">
                                    <ChevronDown size={20} style={{ transform: openMessageId === msg.id ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                                </div>
                            </div>
                            
                            {/* --- Message Body (Collapsible) --- */}
                            {openMessageId === msg.id && (
                                <div className="contact-body">
                                    <p>{msg.message}</p>
                                    <hr />
                                    {!msg.is_read && (
                                        <button 
                                            className="mark-as-read-btn"
                                            onClick={() => handleMarkAsRead(msg.id)}
                                        >
                                            <Eye size={16} /> Mark as Read
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            {/* --- PAGINATION --- */}
            {totalPages > 1 && (
                <div className="pagination-controls-lead">
                    <span>
                        Page {currentPage} of {totalPages}
                        <span style={{ marginLeft: '10px' }}>({totalMessages} messages total)</span>
                    </span>
                    <div>
                        <button onClick={handlePrevPage} disabled={currentPage === 1 || loading}>Previous</button>
                        <button onClick={handleNextPage} disabled={currentPage === totalPages || loading}>Next</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminContact;