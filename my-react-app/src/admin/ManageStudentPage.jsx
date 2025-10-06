import React, { useState, useEffect } from 'react';
import { getStudents, deleteStudent } from '../api/Student'; // You'll need to create these API functions
import './style/ManageStudentPage.css'; // Changed to regular CSS
import { Search, Trash2 } from 'lucide-react';
import './style/adminBase.css'; // Base styles for admin pages
const Spinner = () => (
    <div className="spinner-container">
        <div className="spinner"></div>
    </div>
);

const ManageStudentsPage = () => {
    // --- State Management ---
    const [allStudents, setAllStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // --- Initial Data Fetching ---
    const fetchStudents = async () => {
        try {
            setLoading(true);
            const data = await getStudents();
            setAllStudents(data);
            setFilteredStudents(data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch students. Please try again later.');
            console.error(err); 
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // --- Filtering Logic ---
    useEffect(() => {
        const lowercasedQuery = searchQuery.toLowerCase();
        const filtered = allStudents.filter(student => {
            const profile = student.students_profile;
            const fullName = `${profile?.firstname ?? ''} ${profile?.lastname ?? ''}`.toLowerCase();
            return (
                fullName.includes(lowercasedQuery) ||
                student.email.toLowerCase().includes(lowercasedQuery) ||
                student.phone.toLowerCase().includes(lowercasedQuery)
            )
        });
        setFilteredStudents(filtered);
    }, [searchQuery, allStudents]);

    // --- Action Handlers ---
    const handleDelete = async (studentId) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                await deleteStudent(studentId);
                fetchStudents();
            } catch (err) {
                console.error('Failed to delete student:', err);
                alert('Failed to delete student. Please try again.');
            }
        }
    };

    // --- Render Logic ---
    const renderContent = () => {
        if (loading) return <Spinner />;
        if (error) return <div className="error-message">{error}</div>;
        if (filteredStudents.length === 0 && searchQuery) {
            return <div className="info-message">No students found matching your search.</div>;
        }
        if (allStudents.length === 0) {
            return <div className="info-message">No students have been added yet.</div>;
        }

        return (
            <div className="table-container">
                <div className="student-grid">
                    {/* Header Row */}
                    <div className="grid-header">
                        <div>Sr. No.</div>
                        <div>Name</div> 
                        <div>Course Interested</div>
                        <div>Gender</div>
                        <div style={{justifyContent:"flex-start"}}>Email</div>
                        <div>Contact</div>
                        <div>Action</div>
                    </div>

                    {/* Data Rows */}
                    {filteredStudents.map((student, index) => (
                        <div className="student-card" key={student.id}>
                            <div className="card-srno">{index + 1}</div>
                            <div className="card-name">
                                {student.students_profile?.firstname || "Unknown"} {student.students_profile?.lastname  }
                            </div>
                            <div className="card-course">
                                {student.students_profile?.course_interested || "Not specified"}
                            </div>
                            <div className="card-gender">
                                {student.students_profile?.gender || "Not specified"}
                            </div>
                            <div className="card-email">
                                {student.email}
                            </div>
                            <div className="card-contact">
                                {student.phone}
                            </div>
                            <div className="card-actions">
                                <div className="action-buttons-student">
                                    <button
                                        onClick={() => handleDelete(student.id)}
                                        className="action-btn-student delete-btn-student"
                                    >
                                        <Trash2 size={24} />
                                        
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="page-container-student">
            <div className="page-header-student">
                <h2 className="page-title-student">Manage Students</h2>
                <div className="search-container-student">
                    <input
                        type="text"
                        className="search-input-student"
                        placeholder="Search by name, email or contact..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button className="search-name-student"><Search /></button>
                </div>
            </div>
            {renderContent()}
        </div>
    );
};

export default ManageStudentsPage;
