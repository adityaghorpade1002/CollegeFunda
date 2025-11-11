import React, { useState } from 'react';
import axios from 'axios';
import { useCollegeAuth } from '../context/CollegeAuthContext'; // 1. Re-added this to get college name

// --- Simple Modal Styles (From your file) ---
const modalOverlayStyles = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
};

const modalContentStyles = {
    backgroundColor: 'white',
    padding: '24px',
    borderRadius: '8px',
    width: '90%',
    maxWidth: '500px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
    zIndex: 1001,
};

const closeButtonStyles = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
};

const LeadDetailModal = ({ lead, onClose, onActivityAdded }) => {
    // 2. Get college from auth context
    const { college } = useCollegeAuth();

    // --- 3. State for ALL form fields ---
    const [newStatus, setNewStatus] = useState(lead.current_status);
    const [newNote, setNewNote] = useState('');
    const [callerName, setCallerName] = useState(college?.name || 'College Staff'); // Pre-fill name
    const [activityType, setActivityType] = useState('Call'); // Default to 'Call'
    const [followUpDate, setFollowUpDate] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);

    // --- Helper function (from your file, but I added it back) ---
    const getMinDateTime = () => {
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        return now.toISOString().slice(0, 16); // Format for datetime-local
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            // --- 4. Send ALL fields to the backend ---
            await axios.post('http://localhost:3001/api/leadactivity', {
                lid: lead.lid,
                cid: lead.cid,
                status: newStatus,
                notes: newNote,
                caller_name: callerName,      // <-- New field
                activity_type: activityType,  // <-- New field
                follow_up_at: followUpDate || null // <-- New field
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

    return (
        <div style={modalOverlayStyles} onClick={onClose}>
            <div style={modalContentStyles} onClick={(e) => e.stopPropagation()}>
                <button style={closeButtonStyles} onClick={onClose}>&times;</button>
                
                <h2>{lead.student_name}</h2>
                <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '16px 0' }} />

                <h3>Student Details</h3>
                <p><strong>Email:</strong> {lead.student_email || 'N/A'}</p>
                <p><strong>Phone:</strong> {lead.student_phone || 'N/A'}</p>
                <p><strong>Lead Created:</strong> {new Date(lead.created_at).toLocaleString()}</p>
                
                <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '16px 0' }} />

                <h3>Add New Activity</h3>
                <form onSubmit={handleSubmit}>

                    {/* --- New Field 1: Caller Name --- */}
                    <div style={{ marginBottom: '16px' }}>
                        <label htmlFor="callerName" style={{ display: 'block', marginBottom: '4px' }}>
                            Your Name (Caller)
                        </label>
                        <input
                            type="text"
                            id="callerName"
                            value={callerName}
                            onChange={(e) => setCallerName(e.target.value)}
                            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1..px solid #ccc' }}
                            required
                        />
                    </div>
                    
                    {/* --- New Field 2: Activity Type --- */}
                    <div style={{ marginBottom: '16px' }}>
                        <label htmlFor="activityType" style={{ display: 'block', marginBottom: '4px' }}>
                            Activity Type
                        </label>
                        <select
                            id="activityType"
                            value={activityType}
                            onChange={(e) => setActivityType(e.target.value)}
                            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                        >
                            <option value="Call">Call</option>
                            <option value="Email">Email</option>
                            <option value="Note">Note</option>
                            <option value="Meeting">Meeting</option>
                        </select>
                    </div>

                    {/* --- Existing Field 1: Status --- */}
                    <div style={{ marginBottom: '16px' }}>
                        <label htmlFor="status" style={{ display: 'block', marginBottom: '4px' }}>
                            Update Status
                        </label>
                        <select
                            id="status"
                            value={newStatus}
                            onChange={(e) => setNewStatus(e.target.value)}
                            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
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
                            <option value="Admission Taken">Admission Taken</option>
                        </select>
                    </div>

                    {/* --- Existing Field 2: Note --- */}
                    <div style={{ marginBottom: '16px' }}>
                        <label htmlFor="note" style={{ display: 'block', marginBottom: '4px' }}>
                            Add Note / Last Statement
                        </label>
                        <textarea
                            id="note"
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            rows="4"
                            placeholder="e.g., 'Called student...'"
                            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                        />
                    </div>

                    {/* --- New Field 3: Follow Up --- */}
                    <div style={{ marginBottom: '16px' }}>
                        <label htmlFor="followUpDate" style={{ display: 'block', marginBottom: '4px' }}>
                            Schedule Follow-up (Optional)
                        </label>
                        <input
                            type="datetime-local"
                            id="followUpDate"
                            value={followUpDate}
                            onChange={(e) => setFollowUpDate(e.target.value)}
                            min={getMinDateTime()}
                            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                        />
                    </div>

                    {error && <p style={{ color: 'red' }}>{error}</p>}

                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        style={{ width: '100%', padding: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                        {isSubmitting ? 'Saving...' : 'Save Activity'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LeadDetailModal;