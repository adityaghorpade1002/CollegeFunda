import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ClaimCollege.css'; // Use a matching CSS file name

// Helper to format the date
const formatDate = (iso) => {
    if (!iso) return 'N/A';
    return new Date(iso).toLocaleString();
};

const ClaimCollege = () => {
    const [claims, setClaims] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 1. Fetch all pending claims on component load
    useEffect(() => {
        fetchPendingClaims();
    }, []);

    const fetchPendingClaims = async () => {
        setLoading(true);
        try {
            // Use the GET route we created
            const response = await axios.get('http://localhost:3001/api/claim-college');
            setClaims(response.data.data || []);
        } catch (err) {
            setError('Failed to fetch claims.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // 2. Handle Approve/Reject button clicks
    const handleUpdateStatus = async (claimId, newStatus) => {
        try {
            // Use the PATCH route we created
            await axios.patch(`http://localhost:3001/api/claim-college/${claimId}/status`, {
                status: newStatus,
            });

            // On success, remove the claim from the list
            setClaims(prevClaims => prevClaims.filter(claim => claim.id !== claimId));

        } catch (err) {
            alert(`Failed to ${newStatus} claim.`);
            console.error(err);
        }
    };

    // --- Render Logic ---
    if (loading) return <p>Loading pending claims...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <div className="claims-container">
            <h1 className="claims-header">Pending College Claims</h1>
            {claims.length === 0 ? (
                <p>No pending claims found.</p>
            ) : (
                <table className="claims-table">
                    <thead>
                        <tr>
                            <th>College Name</th>
                            <th>Full Name</th>
                            <th>Email & Phone</th>
                            <th>Job Title</th>
                            <th>Submitted On</th>
                            <th>Proof</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {claims.map((claim) => (
                            <tr key={claim.id}>
                                <td>{claim.college_name} (ID: {claim.college_id})</td>
                                <td>{claim.full_name}</td>
                                <td>
                                    <div>{claim.email}</div>
                                    <div>{claim.phone}</div>
                                </td>
                                <td>{claim.job_title}</td>
                                <td>{formatDate(claim.created_at)}</td>
                                <td>
                                    <a 
                                        href={claim.proof_document_url} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="claims-button claims-button--view"
                                    >
                                        View Proof
                                    </a>
                                </td>
                                <td className="claims-actions">
                                    <button 
                                        className="claims-button claims-button--approve"
                                        onClick={() => handleUpdateStatus(claim.id, 'approved')}
                                    >
                                        Approve
                                    </button>
                                    <button 
                                        className="claims-button claims-button--reject"
                                        onClick={() => handleUpdateStatus(claim.id, 'rejected')}
                                    >
                                        Reject
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ClaimCollege;