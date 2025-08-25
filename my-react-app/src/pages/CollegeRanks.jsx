import React, { useState } from "react";
import "./CollegeRanks.css";

const rankingData = [
  { year: 2025, org: "NIRF", rank: 3, score: 82.5 },
  { year: 2025, org: "QS", rank: 172, score: 74.2 },
  { year: 2025, org: "THE", rank: 201, score: 71.5 },
  { year: 2024, org: "NIRF", rank: 4, score: 80.1 },
  { year: 2024, org: "QS", rank: 180, score: 73.0 },
  { year: 2024, org: "THE", rank: 210, score: 70.0 }
];

const CollegeRankingByOrgs = () => {
  const [yearFilter, setYearFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const uniqueYears = ["All", ...new Set(rankingData.map(r => r.year))];

  const filteredData = rankingData.filter(ranking => {
    const matchesYear = yearFilter === "All" || ranking.year === parseInt(yearFilter);
    const matchesSearch = searchTerm === "" || ranking.org.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesYear && matchesSearch;
  });

  return (
    <div className="college-ranking-page">
      <h1 className="title">IIT Bombay Rankings</h1>

      <div className="toolbar">
        <select 
          className="filter-select" 
          value={yearFilter} 
          onChange={(e) => setYearFilter(e.target.value)}
        >
          {uniqueYears.map((year, idx) => (
            <option key={idx} value={year}>{year}</option>
          ))}
        </select>

        <input
          type="text"
          className="search-bar"
          placeholder="Search by Ranking Org..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="table-wrapper">
        <table className="ranking-table">
          <thead>
            <tr>
              <th>Year</th>
              <th>Organization</th>
              <th>Rank</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, index) => (
              <tr key={index}>
                <td>{row.year}</td>
                <td>{row.org}</td>
                <td className="rank-badge">{row.rank}</td>
                <td>{row.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CollegeRankingByOrgs;
