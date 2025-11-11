import React, { useEffect, useState } from 'react';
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
    switch (status) {
        case 'availed':
            return {
                backgroundColor: '#dcfce7', // Light green
                color: '#166534', // Dark green
            };
        case 'followup':
            return {
                backgroundColor: '#dbeafe', // Light blue
                color: '#1e40af', // Dark blue
            };
        default:
            return {
                backgroundColor: '#f3f4f6', // Light gray
                color: '#374151', // Dark gray
            };
    }
};


const LeadAvailed = () => { 
    const { college } = useCollegeAuth();
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLeads = async () => {
            try {
                const collegeId = college?.cid;
                
                // 1. Updated API endpoint to request ONLY "followup" status
                const response = await axios.get(`http://localhost:3001/api/lead/college/${collegeId}?status=followup`);
                
                setLeads(Array.isArray(response.data) ? response.data : []);
            } catch (err) {
                setError('Failed to load leads');
            } finally {
                setLoading(false);
            }
        };
        if (college) fetchLeads();
    }, [college]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            {/* 2. Changed title */}
            <h1>Follow-up Leads</h1> 
            {leads.length === 0 ? (
                // 3. Updated empty message
                <p>No follow-up leads found.</p>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr>
                                <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb', padding: '8px' }}>Sr. No.</th>
                                <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb', padding: '8px' }}>Created</th>
                                <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb', padding: '8px' }}>Student</th>
                                <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb', padding: '8px' }}>Email</th>
                                <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb', padding: '8px' }}>Phone</th>
                                <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb', padding: '8px' }}>Course Interested</th>
                                <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb', padding: '8px' }}>Status</th>
                                <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb', padding: '8px' }}>Last Activity</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leads.map((lead, index) => {
                                const fullName = lead?.profile ? `${lead.profile.firstname || ''} ${lead.profile.lastname || ''}`.trim() : '';
                                const statusStyle = getStatusStyle(lead.current_status);

                                return (
                                    <tr key={lead.lid}>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{index + 1}</td>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{formatDateOnly(lead.created_at)}</td>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{fullName || '-'}</td>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{lead?.student?.email || '-'}</td>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{lead?.student?.phone || '-'}</td>
                                        <td style={{ borderBottom: '1D solid #f3f4f6', padding: '8px' }}>{lead?.profile?.course_interested || '-'}</td>
                                        
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>
                                            <span style={{ 
                                                ...statusStyle,
                                                padding: '2px 8px', 
                                                borderRadius: '12px', 
                                                fontSize: '0.875rem'
                                            }}>
                                                {lead.current_status}
                                            </span>
                                        </td>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{formatDateOnly(lead.last_activity_at)}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default LeadAvailed;