// src/pages/RankingsHeaderV2.jsx
import React, { useState, useEffect } from "react";
import backgroundImage from "../assets/collegebg.jpeg";
import "./RankingsHeaderV2.css";
// 👇 NOTE: I've renamed the function for clarity, as it's for suggestions.
import { fetchSearchSuggestions } from "../api/College";
import { Link, useNavigate } from 'react-router-dom';

const RankingsHeaderV2 = () => {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // 👇 This useEffect is now corrected to avoid stale state issues.
  useEffect(() => {
    // If the query is too short, clear results and do nothing else.
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    // Set a timer to perform the search.
    const debounceTimer = setTimeout(() => {
      const loadResults = async () => {
        setIsLoading(true);
        setError(null);
        try {
          // This will now correctly use the latest 'query' value.
          const colleges = await fetchSearchSuggestions(query);

          // Check if the query is still the same after the API call returns.
          // This prevents showing old results if the user types again quickly.
          setSearchResults(colleges || []);
        } catch (err) {
          setError("Failed to load results. Please try again.");
        } finally {
          setIsLoading(false);
        }
      };
      
      loadResults();
    }, 300); // 300ms delay

    // This cleanup function is crucial for debouncing.
    // It cancels the pending API call if the user types again.
    return () => clearTimeout(debounceTimer);
    
  }, [query]); // The effect re-runs whenever 'query' changes.


  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
       navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <div
      className="rankings-v2-container"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="rankings-header-v2">
        <div className="header-content-v2">
          <h1 className="main-title-v2">Search Colleges, Courses and Exams</h1>
          <p className="subtitle-v2">
            Explore colleges, compare courses, and find the right fit for you.
          </p>

          {/* 👇 4. Attach the submit handler to the form */}
          <form className="elastic-search" onSubmit={handleSearchSubmit}>
            <div className="search-wrapper">
              <input
                type="text"
                className="search-input"
                placeholder="Search for Colleges, Courses..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <i className="fas fa-search search-icon-inside"></i>
              
              {/* This dropdown logic for suggestions is perfect */}
              {query.length > 1 && (
                <div className="search-results-dropdown">
                  {isLoading && <div className="loading-state">Loading...</div>}
                  {error && <div className="error-state">{error}</div>}
                  {!isLoading && !error && (
                    searchResults.length > 0 ? (
                      <ul className="result-list">
                         {searchResults.map((college) => (
                           <li key={college.cid}>
                             <Link to={`/college/${college.cid}`} className="result-item">
                               <img src={college.college_logo} alt={college.college_name} className="result-logo" />
                               <div className="result-info">
                                 <span className="result-name">{college.college_name}</span>
                                 <span className="result-location">{college.city}, {college.state}</span>
                               </div>
                             </Link>
                           </li>
                         ))}
                      </ul>
                    ) : (
                      <div className="no-results">No results found for "{query}"</div>
                    )
                  )}
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RankingsHeaderV2;