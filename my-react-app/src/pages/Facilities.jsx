import React, { useState, useEffect } from "react";
import "./Facilities.css";
import { getFacilitiesByCollegeId, getFacilityCategories } from "../api/College.js";

// The component now accepts a collegeId prop
const Facilities = ({ collegeId }) => {
  // State for data, categories, loading, and errors
  const [facilities, setFacilities] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState("All Facilities");
  const [search, setSearch] = useState("");

  // Effect to fetch data when the component loads or collegeId changes
  useEffect(() => {
    if (!collegeId) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch both facilities and categories at the same time
        const [facilitiesData, categoriesData] = await Promise.all([
          getFacilitiesByCollegeId(collegeId),
          getFacilityCategories(collegeId)
        ]);
        
        setFacilities(facilitiesData);
        // Add "All Facilities" to the beginning of the fetched categories
        setCategories(["All Facilities", ...categoriesData]);

      } catch (err) {
        setError("Failed to load facilities data.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [collegeId]);

  // The filtering logic remains the same but now works on the 'facilities' state
  const filteredFacilities = facilities.filter((facility) => {
    const matchCategory = selectedCategory === "All Facilities" || facility.category === selectedCategory;
    const searchLower = search.toLowerCase();
    
    // Updated search logic to check the new details structure
    const detailsString = facility.facility_details.map(d => `${d.heading} ${d.content}`).join(" ");
    const matchSearch =
      facility.title.toLowerCase().includes(searchLower) ||
      facility.description.toLowerCase().includes(searchLower) ||
      detailsString.toLowerCase().includes(searchLower);

    return matchCategory && matchSearch;
  });

  // Handle loading and error states
  if (loading) return <p className="loading-message">Loading facilities...</p>;
  if (error) return <p className="error-message">{error}</p>;

  return (
    <div className="facilities-page">
      <h1 className="page-heading">College Facilities</h1>

      <div className="categories">
        {/* Categories are now dynamic */}
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={`facility-cards ${selectedCategory === "All Facilities" ? "scroll-view" : ""}`}>
        {filteredFacilities.length > 0 ? (
          filteredFacilities.map((facility) => (
            <div className="facility-card" key={facility.facility_id}>
              {/* Note: using facility.images now from the DB */}
              <img className="facility-image" src={facility.images} alt={facility.title} />
              <div className="facility-info">
                <h3>{facility.title}</h3>
                <p>{facility.description}</p>
                <span className="category-tag">{facility.category}</span>
                
                {/* 👇 Updated details rendering to match new data structure */}
                <ul className="facility-details">
                  {facility.facility_details && facility.facility_details.map((detail, index) => (
                    <li key={index}>
                      <strong>{detail.heading}:</strong> {detail.content}
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No facilities found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default Facilities;