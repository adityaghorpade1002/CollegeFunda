import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useCollegeAuth } from '../context/CollegeAuthContext';

const formatDateOnly = (iso) => {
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

    useEffect(() => {
        const fetchLeads = async () => {
            try {
                const collegeId = college?.cid; 
                const response = await axios.get(`http://localhost:3001/api/lead/college/${collegeId}`);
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
            <h1>Student Leads</h1>
            {leads.length === 0 ? (
                <p>No leads found.</p>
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
                                <th style={{ textAlign: 'left', borderBottom: '1px solid #e5e7eb', padding: '8px' }}>Gender</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leads.map((lead,index) => {
                                const fullName = lead?.profile ? `${lead.profile.firstname || ''} ${lead.profile.lastname || ''}`.trim() : '';
                                return (
                                    <tr key={lead.lid}>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{index+1}</td>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{formatDateOnly(lead.created_at)}</td>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{fullName || '-'}</td>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{lead?.student?.email || '-'}</td>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{lead?.student?.phone || '-'}</td>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{lead?.profile?.course_interested || '-'}</td>
                                        <td style={{ borderBottom: '1px solid #f3f4f6', padding: '8px' }}>{lead?.profile?.gender || '-'}</td>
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

export default StudentLead;


