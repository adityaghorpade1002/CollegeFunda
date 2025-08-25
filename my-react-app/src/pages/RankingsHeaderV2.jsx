import React, { useState } from "react";
import backgroundImage from "../assets/collegebg.jpeg"; // ✅ Import image
import "./RankingsHeaderV2.css";

const RankingsHeaderV2 = () => {
  const rating = 4.6;
  const totalRatings = 19234;

  const [query, setQuery] = useState("");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const websiteData = [
    { type: "College", name: "IIT Delhi" },
    { type: "College", name: "IIT Bombay" },
    { type: "College", name: "Delhi University" },
    { type: "Exam", name: "JEE Main" },
    { type: "Exam", name: "CAT" },
    { type: "Course", name: "B.Tech in CSE" },
    { type: "Course", name: "MBA in Marketing" },
    { type: "Course", name: "Data Science Bootcamp" },
  ];

  const trendingSearches = [
    "Upcoming Exams",
    '"IIT" in Colleges',
    '"CAT" in Exams',
    '"CAT Cutoff" in News',
    '"MBA Colleges" in Delhi/NCR',
    '"MCA Colleges" in Delhi/NCR',
  ];

  const handleSearchClick = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);

  const searchResults = websiteData.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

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
            Explore colleges, compare courses, and find the right exams for your
            career path.
          </p>

          {/* Search Bar */}
          <form className="elastic-search" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              className="search-input"
              placeholder="Search for Colleges, Exams, News and more"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={handleSearchClick}
            />
            <button type="submit" className="search-btn">
              <i className="fas fa-search"></i>
            </button>
          </form>
        </div>
      </div>

      {/* Drawer */}
      <div className={`search-drawer ${isDrawerOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <h2>Search for Colleges, Exams, News and more</h2>
          <button className="close-btn" onClick={closeDrawer}>
            ×
          </button>
        </div>

        <div className="drawer-content">
          {query.trim() === "" ? (
            <>
              <h3 className="trending-title">TRENDING SEARCHES</h3>
              <ul className="trending-list">
                {trendingSearches.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </>
          ) : searchResults.length > 0 ? (
            <>
              <h3>
                Showing results for: <strong>{query}</strong>
              </h3>
              <ul className="result-list">
                {searchResults.map((item, index) => (
                  <li key={index}>
                    <strong>{item.type}</strong>: {item.name}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>No results found for "{query}"</p>
          )}
        </div>
      </div>

      {isDrawerOpen && (
        <div className="drawer-overlay" onClick={closeDrawer}></div>
      )}
    </div>
  );
};

export default RankingsHeaderV2;
