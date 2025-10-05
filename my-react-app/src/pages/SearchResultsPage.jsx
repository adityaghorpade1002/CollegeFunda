import React, { useState, useEffect } from 'react';
// import { useParams, Link } from 'react-router-dom';
import { Link, useSearchParams } from 'react-router-dom';
import { fetchSearchResults, fetchAllStates, fetchCitiesByState, fetchAllCities } from '../api/College';
import Navbar from './Navbar';
import './SearchResultsPage.css';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const StarRating = ({ rating }) => {
  // ... (StarRating component code is unchanged)
  const numericRating = Number(rating) || 0;
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (numericRating >= i) stars.push(<FaStar key={`full-${i}`} />);
    else if (numericRating >= i - 0.5) stars.push(<FaStarHalfAlt key={`half-${i}`} />);
    else stars.push(<FaRegStar key={`empty-${i}`} />);
  }
  return <span className="star-rating">{stars}</span>;
};

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);

  // A single state object to manage all filters
  const [filters, setFilters] = useState({
    query: searchParams.get('q') || '',
    city: searchParams.get('city') || '',
    state: searchParams.get('state') || '',
    rating: searchParams.get('rating') || '',
    feesRange: ''
  });

  useEffect(() => {
    setFilters({
      query: searchParams.get('q') || '',
      city: searchParams.get('city') || '',
      state: searchParams.get('state') || '',
      rating: searchParams.get('rating') || '',
    });
  }, [searchParams]);
  const [stateOptions, setStateOptions] = useState([]);
  const [cityOptions, setCityOptions] = useState([]);

  useEffect(() => {
    const loadStates = async () => {
      const states = await fetchAllStates();
      setStateOptions(states || []);
    };
    loadStates();
  }, []);
  useEffect(() => {
    const loadCities = async () => {
      const cities = await fetchAllCities();
      setCityOptions(cities || []);
    };
    loadCities();
  }, []);

  // 2. Fetch cities whenever the selected state changes
  useEffect(() => {
    if (filters.state) {
      const loadCities = async () => {
        const cities = await fetchCitiesByState(filters.state);
        setCityOptions(cities || []);
      };
      loadCities();
    } else {
      // If no state is selected, clear the city options
      setCityOptions([]);
    }
  }, [filters.state]); // This effect depends only on the selected state
  // This effect re-runs your search whenever any filter is changed
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      const loadColleges = async () => {
        try {
          setLoading(true);
          const { colleges: data } = await fetchSearchResults(filters);
          setColleges(data || []);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      loadColleges();
    }, 500); // Debounce to prevent rapid API calls

    return () => clearTimeout(debounceTimer);
  }, [filters]);

  // Handler to update any filter
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    if (name === 'state') {
      setFilters(prev => ({ ...prev, state: value, city: '' }));
    } else {
      setFilters(prev => ({ ...prev, [name]: value }));
    }

  };

  return (
    <>

      <div className="search-results-page">

        <header className="page-header">

          <h1>
            {filters.city
              ? `Colleges in "${filters.city}"`
              : (filters.query ? `Results for "${filters.query}"` : "All Colleges")}
          </h1>
        </header>

        {/* 👇 This is the new container for the search bar and filters */}
        <div className="filters-and-search-bar">

          {/* Left Side: The Search Bar */}
          <div className="header-search-bar">
            <input
              type="text"
              name="query"
              value={filters.query}
              onChange={handleFilterChange}
              placeholder="Refine your search..."
            />
            <i className="fas fa-search"></i>
          </div>

          {/* Right Side: The Filters */}
          <div className="filters-container">
            <select name="state" onChange={handleFilterChange} value={filters.state}>
              <option value="">Filter by State</option>
              {stateOptions.map(state => <option key={state} value={state}>{state}</option>)}
            </select>

            <select name="city" onChange={handleFilterChange} value={filters.city} >
              <option value="">Filter by City</option>
              {/* City options are now dynamically populated */}
              {cityOptions.map(city => <option key={city} value={city}>{city}</option>)}
            </select>
            <select name="rating" onChange={handleFilterChange} value={filters.rating}>
              <option value="">Filter by Rating</option>
              <option value="4">4+ Stars</option>
              <option value="3">3+ Stars</option>
              <option value="2">2+ Stars</option>
              <option value="1">1+ Stars</option>
              <option value="0">0+ Stars</option>
            </select>
          </div>

        </div>



        {/* College List Section */}
        <main className="college-list">
          {loading ? (
            <p>Loading results...</p>
          ) : colleges.length > 0 ? (
            colleges.map(college => (
              <Link to={`/college/${college.cid}`} className="college-list-item-link" key={college.cid}>
                <div className="college-list-item">
                  <img src={college.college_logo} alt={`${college.college_name} logo`} className="item-logo" />
                  <div className="item-details">
                    <div className="item-header">
                      <h3>{college.college_name} <span>({college.college_short_name})</span></h3>
                      <span className="item-location">{college.city}, {college.state}</span>
                    </div>
                    <p className="item-courses">
                      <strong>Courses:</strong> {college.courses_list}
                    </p>
                    <div className="item-footer">
                      <span>Estd. {college.established_year}</span>
                      <div className="item-rating">
                        <StarRating rating={college.avg_rating} />
                        <strong>{(Number(college.avg_rating) || 0).toFixed(1)}/5</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p>No colleges found matching your criteria.</p>
          )}
        </main>
      </div>
    </>
  );
};

export default SearchResultsPage;