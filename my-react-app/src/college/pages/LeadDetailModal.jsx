import React, { useState } from 'react';
import axios from 'axios';
import { useCollegeAuth } from '../context/CollegeAuthContext';

// --- Enhanced Modal Styles ---
const modalOverlayStyles = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
};

const modalContentStyles = {
    backgroundColor: 'white',
    padding: '28px',
    borderRadius: '12px',
    width: '90%',
    maxWidth: '500px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
    zIndex: 1001,
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif',
    maxHeight: '90vh',
    overflowY: 'auto',
    position: 'relative',
    boxSizing: 'border-box',
};

const closeButtonStyles = {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'none',
    border: 'none',
    fontSize: '1.75rem',
    cursor: 'pointer',
    color: '#9ca3af',
    lineHeight: '1',
};

const headerStyles = {
    margin: 0,
    marginBottom: '12px',
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#111827',
};

const subHeaderStyles = {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#374151',
    borderBottom: '1px solid #e5e7eb',
    paddingBottom: '8px',
    marginTop: '24px',
    marginBottom: '16px',
};

const detailItemStyles = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '8px',
    color: '#4b5563',
    fontSize: '0.9rem',
};

// ... (all other styles are the same) ...
const formGroupStyles = {
    marginBottom: '16px',
};

const labelStyles = {
    display: 'block',
    marginBottom: '6px',
    fontSize: '0.875rem',
    fontWeight: '500',
    color: '#374151',
};

const inputStyles = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '6px',
    border: '1px solid #d1d5db',
    boxSizing: 'border-box',
    fontSize: '0.9rem',
};

const buttonStyles = {
    width: '100%',
    padding: '12px 16px',
    border: 'none',
    borderRadius: '6px',
    backgroundColor: '#2563eb',
    color: 'white',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'background-color 0.2s',
    marginTop: '8px',
};

const buttonDisabledStyles = {
    backgroundColor: '#9ca3af',
    cursor: 'not-allowed',
};

const errorStyles = {
    color: '#dc2626',
    fontSize: '0.875rem',
    marginTop: '8px',
};

// --- Component ---

const LeadDetailModal = ({ lead, onClose, onActivityAdded }) => {
    const { college } = useCollegeAuth();

    // --- State (No Changes) ---
    const [newStatus, setNewStatus] = useState(lead.current_status);
    const [newNote, setNewNote] = useState('');
    const [callerName, setCallerName] = useState(college?.name || '');
    const [activityType, setActivityType] = useState('Call');
    const [followUpDate, setFollowUpDate] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);

    // --- Helper Function (No Changes) ---
    const getMinDateTime = () => {
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        return now.toISOString().slice(0, 16);
    };

    // --- Submit Handler (No Changes) ---
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);
        try {
            await axios.post('http://localhost:3001/api/leadactivity', {
                lid: lead.lid,
                cid: lead.cid,
                status: newStatus,
                notes: newNote,
                caller_name: callerName,
                activity_type: activityType,
                follow_up_at: followUpDate || null
            });
            onActivityAdded();
            onClose();
        } catch (err) {
            console.error('Failed to add activity:', err);
            setError('Failed to save. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // --- Enhanced JSX (with new student details) ---
    return (
        <div style={modalOverlayStyles} onClick={onClose}>
            <div style={modalContentStyles} onClick={(e) => e.stopPropagation()}>
                <button style={closeButtonStyles} onClick={onClose}>&times;</button>
                
                <h2 style={headerStyles}>{lead.student_name}</h2>
                
                {/* --- Student Details (UPDATED) --- */}
                <h3 style={subHeaderStyles}>Student Details</h3>
                <div style={detailItemStyles}>
                    <strong>Email:</strong> {lead.student_email || 'N/A'}
                </div>
                <div style={detailItemStyles}>
                    <strong>Phone:</strong> {lead.student_phone || 'N/A'}
                </div>
                {/* --- NEW FIELDS ADDED HERE --- */}
                <div style={detailItemStyles}>
                    <strong>City:</strong> {lead.city || 'N/A'}
                </div>
                <div style={detailItemStyles}>
                    <strong>Exam Given:</strong> {lead.exam_given || 'N/A'}
                </div>
                <div style={detailItemStyles}>
                    <strong>Percentile:</strong> {lead.percentile ? `${lead.percentile}%` : 'N/A'}
                </div>
                {/* --- END NEW FIELDS --- */}
                <div style={detailItemStyles}>
                    <strong>Lead Created:</strong> {new Date(lead.created_at).toLocaleString()}
                </div>
                
                {/* --- Add New Activity Form (No Changes) --- */}
                <h3 style={subHeaderStyles}>Add New Activity</h3>
                <form onSubmit={handleSubmit}>

                    {/* --- Caller Name --- */}
                    <div style={formGroupStyles}>
                        <label htmlFor="callerName" style={labelStyles}>
                            Your Name (Caller)
                        </label>
                        <input
                            type="text"
                            id="callerName"
                            value={callerName}
                            onChange={(e) => setCallerName(e.target.value)}
                            style={inputStyles}
                            required
                        />
                    </div>
                    
                    {/* --- Activity Type --- */}
                    <div style={formGroupStyles}>
                        <label htmlFor="activityType" style={labelStyles}>
                            Activity Type
                        </label>
                        <select
                            id="activityType"
                            value={activityType}
                            onChange={(e) => setActivityType(e.target.value)}
                            style={inputStyles}
                        >
                            <option value="Call">Call</option>
                            <option value="Email">Email</option>
                            <option value="Note">Note</option>
                            <option value="Meeting">Meeting</option>
                        </select>
                    </div>

                    {/* --- Update Status --- */}
                    <div style={formGroupStyles}>
                        <label htmlFor="status" style={labelStyles}>
                            Update Status
                        </label>
                        <select
                            id="status"
                            value={newStatus}
                            onChange={(e) => setNewStatus(e.target.value)}
                            style={inputStyles}
                        >
                            {/* Same options as your file */}
                            {/* <option value="Contacted">Contacted</option> */}
                            <option value="Interested">Interested</option>
                            <option value="Did not Receive Call">Did not Receive Call</option>
                            <option value="Not Interested">Not Interested</option>
                            <option value="Follow Up">Follow Up</option>
                            <option value="Not Reachable">Not Reachable</option>
                            <option value="Switched Off">Switched Off</option>
                            <option value="User Busy">User Busy</option>
                            <option value="Cutting the Call">Cutting The Call</option>
                            <option value="Not Picking">Not Picking</option>
                            <option value="Wrong Number">Wrong Number</option>
                            <option value="Not Eligible">Not Eligible</option>
                            <option value="Admission Taken">Admission Taken</option>
                        </select>
                    </div>

                    {/* --- Note --- */}
                    <div style={formGroupStyles}>
                        <label htmlFor="note" style={labelStyles}>
                            Add Note / Last Statement
                        </label>
                        <textarea
                            id="note"
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            rows="4"
                            placeholder="e.g., 'Called student...'"
                            style={{...inputStyles, height: 'auto'}} // Allow textarea to resize
                        />
                    </div>

                    {/* --- Follow Up --- */}
                    <div style={formGroupStyles}>
                        <label htmlFor="followUpDate" style={labelStyles}>
                            Schedule Follow-up (Optional)
                        </label>
                        <input
                            type="datetime-local"
                            id="followUpDate"
                            value={followUpDate}
                            onChange={(e) => setFollowUpDate(e.target.value)}
                            min={getMinDateTime()}
                            style={inputStyles}
                        />
                    </div>

                    {error && <p style={errorStyles}>{error}</p>}

                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        style={isSubmitting ? { ...buttonStyles, ...buttonDisabledStyles } : buttonStyles}
                    >
                        {isSubmitting ? 'Saving...' : 'Save Activity'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LeadDetailModal;