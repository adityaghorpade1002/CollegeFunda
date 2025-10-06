import React, { useState, useEffect, useCallback } from 'react';
import './style/CoursePage.css'; 
import { Search } from 'lucide-react';
import FilterComponent from './FiterComponent';
import { getCourses } from '../api/Course';
import './style/adminBase.css'; // Base styles for admin pages
const Spinner = () => (
    <div className="spinner-container">
        <div className="spinner"></div>
    </div>
);

const ManageCourse = () => {
    // --- State Management (No changes here) ---
    const [unfilteredCourse, setUnfilteredCourse] = useState([]);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
   
    const [searchQuery, setSearchQuery] = useState('');

    // --- Data Fetching and Logic (No changes here) ---
    useEffect(() => {
        const fetchAndSetupCourses = async () => {
            try {
                setLoading(true);
                const data = await getCourses();
                setUnfilteredCourse(data);
                setCourses(data);
                setError(null);
            } catch (err) {
                setError('Failed to fetch colleges. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchAndSetupCourses();
    }, []);

    
    useEffect(() => {
        let filteredData = [...unfilteredCourse];
        if (searchQuery) {
            const lowercasedQuery = searchQuery.toLowerCase();
            filteredData = filteredData.filter(course =>
                course.course_name.toLowerCase().includes(lowercasedQuery) ||
                course.short_course_name.toLowerCase().includes(lowercasedQuery)
            );
        }
        setCourses(filteredData);
    }, [searchQuery, unfilteredCourse]);

    const handleEdit = (id) => console.log(`Editing college with ID: ${id}`);
    const handleDelete = (id) => console.log(`Deleting college with ID: ${id}`);

    // --- Render Logic ---
    const renderContent = () => {
        if (loading) return <Spinner />;
        if (error) return <div className="error-message">{error}</div>;

        return (
            <>
              
                {courses.length === 0 ? (
                    <div className="info-message">No courses match the current filters.</div>
                ) : (
                    // In your renderContent function
// ...
<div className="table-container" style={{padding: '0px 10px'}}>
    {/* Use a div for the grid container */}
    <div className="college-grid">
        {/* 1. Create a Header Row (optional but good practice) */}
        <div className="grid-header">
            <div>Sr. No.</div>
            <div>Course Name</div>
            <div>Short Course Name</div>
            <div>Degree Type</div>
            <div>Actions</div>
        </div>

        {/* 2. Map over your data to create grid items (cards) */}
        {courses.map((course, index) => (
            <div className="college-card" key={course.crid}>
                <div className="card-srno">{index + 1}</div>
                
                
                <div className="card-name">{course.course_name}</div>
                <div className="card-location">{course.short_course_name}</div>
                <div className="card-name">{course.degree_type}</div>
                <div className="card-actions">
                    <div className="action-buttons">
                        <button onClick={() => handleEdit(course.crid)} className="action-btn edit-btn">Edit</button>
                        <button onClick={() => handleDelete(course.crid)} className="action-btn delete-btn">Delete</button>
                    </div>
                </div>
            </div>
        ))}
    </div>
</div>
// ...
                )}
            </>
        );
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1 className="page-title">Manage Courses</h1>
                <div className="search-container">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search by course name"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button className="search-name"><Search /></button>
                </div>
            </div>

            {renderContent()}
        </div>
    );
};

export default ManageCourse;