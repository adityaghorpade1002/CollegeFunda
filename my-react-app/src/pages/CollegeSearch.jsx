import React, { useEffect, useState } from "react";
import "./CollegeSearch.css";
import { fetchSearchResults, fetchAllStates, fetchCitiesByState } from "../api/College"; // Assuming these are in College.js
import { useNavigate } from "react-router-dom";
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import Pagination from '../component/Pagination';

const StarRating = ({ rating }) => {
  const numericRating = Number(rating) || 0;
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (numericRating >= i) stars.push(<FaStar key={`full-${i}`} />);
    else if (numericRating >= i - 0.5) stars.push(<FaStarHalfAlt key={`half-${i}`} />);
    else stars.push(<FaRegStar key={`empty-${i}`} />);
  }
  return <span className="star-rating">{stars}</span>;
};

export default function CollegeSearch() {
  const navigate = useNavigate();
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1); 
  const [totalPages, setTotalPages] = useState(0);  
   const [totalColleges, setTotalColleges] = useState(0);
  // A single state object to manage all filters
  const [filters, setFilters] = useState({
    query: '',
    city: '',
    state: '',
    rating: '',
    // Add other filters like feesRange here if needed
  });

  // State for populating dropdowns
  const [stateOptions, setStateOptions] = useState([]);
  const [cityOptions, setCityOptions] = useState([]);

  // 1. Fetch static dropdown data on initial load
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        const states = await fetchAllStates();
        setStateOptions(states || []);
      } catch (err) {
        console.error("Failed to load filter options:", err);
      }
    };
    loadFilterOptions();
  }, []);

  // 2. Fetch cities when a state is selected
  useEffect(() => {
    if (filters.state) {
      const loadCities = async () => {
        const cities = await fetchCitiesByState(filters.state);
        setCityOptions(cities || []);
      };
      loadCities();
    } else {
      setCityOptions([]); // Clear cities if no state is selected
    }
  }, [filters.state]);

  // 3. Fetch college results whenever any filter changes (with debouncing)
   useEffect(() => {
    const debounceTimer = setTimeout(() => {
      const loadColleges = async () => {
        setLoading(true);
        try {
          // Pass the current page to your API call
          const { colleges: data, pagination } = await fetchSearchResults({ ...filters, page: currentPage });
          setColleges(data || []);
          // Set pagination data from the API response
          setTotalPages(pagination.totalPages || 0);
          setTotalColleges(pagination.totalItems || 0);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      loadColleges();
    }, 500);

    return () => clearTimeout(debounceTimer);
  }, [filters, currentPage]); 


  const handleFilterChange = (e) => {
    const { name, value } = e.target;
     setCurrentPage(1);
    // When changing state, reset the city filter
    if (name === 'state') {
      setFilters(prev => ({ ...prev, state: value, city: '' }));
    } else {
      setFilters(prev => ({ ...prev, [name]: value }));
    }
  };
    const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Optional: scroll to top of results
    // window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };

  return (
    <div className="college-search-page">
      <h1 className="page-title">Find Your Perfect College</h1>

      {/* --- Filter Section --- */}
      <div className="filters-wrapper">
        <input
          type="text"
          name="query"
          className="main-search-input"
          placeholder="Search by College, Course, City..."
          value={filters.query}
          onChange={handleFilterChange}
        />
        <select name="state" onChange={handleFilterChange} value={filters.state}>
          <option value="">Select State</option>
          {stateOptions.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select name="city" onChange={handleFilterChange} value={filters.city} disabled={!filters.state}>
          <option value="">Select City</option>
          {cityOptions.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select name="rating" onChange={handleFilterChange} value={filters.rating}>
          <option value="">Any Rating</option>
          <option value="4">4+ Stars</option>
          <option value="3">3+ Stars</option>
        </select>
      </div>

      <main className="results-container">
        {loading ? (
          <p className="loading-message">Loading...</p>
        ) : colleges.length > 0 ? (
          <>
            <div className="results-summary">
              Showing {colleges.length} of {totalColleges} colleges
            </div>
            <div className="table-responsive-wrapper">
            <table className="results-table">
              <thead>
                <tr>
                  <th>College</th>
                  <th>Affiliation</th>
                  <th>Rating</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {colleges.map((college) => (
                  <tr key={college.cid}>
                    <td onClick={() => navigate(`/college/${college.cid}`)} style={{cursor: "pointer"}}>
                      <div className="college-cell">
                        <img src={college.college_logo} alt={`${college.college_name} logo`} className="table-logo" />
                        <div className="college-cell-info">
                          <strong>{college.college_name}</strong>
                          <span>{college.city}, {college.state}</span>
                        </div>
                      </div>
                    </td>
                    <td className="courses-cell" onClick={() => navigate(`/college/${college.cid}`)} style={{cursor: "pointer"}}>{college.affiliation}</td>
                    <td onClick={() => navigate(`/college/${college.cid}`)} style={{cursor: "pointer"}}>
                      <div className="rating-cell">
                        <StarRating rating={college.avg_rating} />
                        <span>{(Number(college.avg_rating) || 0).toFixed(1)}</span>
                      </div>
                    </td>
                    <td>
                      <button onClick={() => navigate(`/college/${college.cid}`)} className="table-button">
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
           <Pagination 
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={handlePageChange}
            />
          </>
        ) : (
          <p className="no-results-message">No colleges found matching your criteria.</p>
        )}
      </main>
    </div>
  );
}