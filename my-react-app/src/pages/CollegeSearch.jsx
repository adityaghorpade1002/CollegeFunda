import React, { useState, useEffect } from "react";
import "./CollegeSearch.css";
import { getColleges } from "../api/College";
import { useNavigate } from "react-router-dom";

export default function CollegeSearch() {
  const courses = ["BBA", "MBA", "B.Tech", "M.Tech", "MBBS", "LLB"];
  const cities = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Pune"];
  const navigate = useNavigate();

  const sampleColleges = [
    {
      name: "IIM Ahmedabad",
      course: "MBA",
      city: "Ahmedabad",
      rating: 4.8,
      established: 1961,
      ranking: 1,
      fees: 2300000,
      placement: 95,
      type: "Government",
      accreditation: "NAAC A++",
      exams: ["CAT"],
      distance: 10
    },
    {
      name: "IIT Delhi",
      course: "B.Tech",
      city: "Delhi",
      rating: 4.7,
      established: 1961,
      ranking: 2,
      fees: 850000,
      placement: 92,
      type: "Government",
      accreditation: "NAAC A+",
      exams: ["JEE"],
      distance: 8
    },
    {
      name: "Symbiosis Pune",
      course: "MBA",
      city: "Pune",
      rating: 4.4,
      established: 1971,
      ranking: 25,
      fees: 1200000,
      placement: 85,
      type: "Private",
      accreditation: "NAAC A",
      exams: ["CAT", "MAT", "XAT"],
      distance: 5
    },
    {
      name: "AIIMS Delhi",
      course: "MBBS",
      city: "Delhi",
      rating: 4.9,
      established: 1956,
      ranking: 3,
      fees: 50000,
      placement: 98,
      type: "Government",
      accreditation: "NAAC A++",
      exams: ["NEET"],
      distance: 3
    },
    {
      name: "NLSIU Bangalore",
      course: "LLB",
      city: "Bangalore",
      rating: 4.6,
      established: 1987,
      ranking: 8,
      fees: 200000,
      placement: 90,
      type: "Government",
      accreditation: "NAAC A+",
      exams: ["CLAT"],
      distance: 12
    },
    {
      name: "VIT Vellore",
      course: "B.Tech",
      city: "Chennai",
      rating: 4.3,
      established: 1984,
      ranking: 15,
      fees: 700000,
      placement: 80,
      type: "Private",
      accreditation: "NAAC A",
      exams: ["JEE", "VITEEE"],
      distance: 25
    }
  ];

  const [selectedCourse, setSelectedCourse] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [filters, setFilters] = useState({ fees: "", ranking: "", exam: "", distance: "" });
  const [filteredColleges, setFilteredColleges] = useState(sampleColleges);
  const [sortBy, setSortBy] = useState("ranking");
  const [college, setcollege] = useState([]);

  useEffect(() => {
    const loadData = async() => {
      try{
        const dummyData = await getColleges();
        setcollege(dummyData);
      }
      catch(err){
        console.log(err);
      }
    }
    loadData();
  }, [])

  useEffect(() => {
    handleSearch();
  }, [selectedCourse, selectedCity, filters, sortBy]);

  const handleSearch = () => {
    let results = sampleColleges.filter((college) => {
      const matchesCourse = selectedCourse ? college.course === selectedCourse : true;
      const matchesCity = selectedCity ? college.city === selectedCity : true;
      const matchesFees = filters.fees ? filterFees(college.fees, filters.fees) : true;
      const matchesRanking = filters.ranking ? filterRanking(college.ranking, filters.ranking) : true;
      const matchesExam = filters.exam ? college.exams.includes(filters.exam) : true;
      const matchesDistance = filters.distance ? filterDistance(college.distance, filters.distance) : true;
      return matchesCourse && matchesCity && matchesFees && matchesRanking && matchesExam && matchesDistance;
    });

    results = sortResults(results, sortBy);
    setFilteredColleges(results);
  };

  const filterFees = (fees, range) => {
    switch (range) {
      case "0-50K":
        return fees <= 50000;
      case "50K-1L":
        return fees > 50000 && fees <= 100000;
      case "1L-2L":
        return fees > 100000 && fees <= 200000;
      case "2L-5L":
        return fees > 200000 && fees <= 500000;
      case "5L+":
        return fees > 500000;
      default:
        return true;
    }
  };

  const filterRanking = (ranking, tier) => {
    switch (tier) {
      case "Top 10":
        return ranking <= 10;
      case "11-50":
        return ranking > 10 && ranking <= 50;
      case "51-100":
        return ranking > 50 && ranking <= 100;
      case "101-200":
        return ranking > 100 && ranking <= 200;
      case "200+":
        return ranking > 200;
      default:
        return true;
    }
  };

  const filterDistance = (distance, range) => {
    switch (range) {
      case "0-5km":
        return distance <= 5;
      case "5-10km":
        return distance > 5 && distance <= 10;
      case "10-25km":
        return distance > 10 && distance <= 25;
      case "25-50km":
        return distance > 25 && distance <= 50;
      case "50km+":
        return distance > 50;
      default:
        return true;
    }
  };

  const sortResults = (colleges, sortType) => {
    const sorted = [...colleges];
    switch (sortType) {
      case "ranking":
        return sorted.sort((a, b) => a.ranking - b.ranking);
      case "fees-low":
        return sorted.sort((a, b) => a.fees - b.fees);
      case "fees-high":
        return sorted.sort((a, b) => b.fees - a.fees);
      case "distance":
        return sorted.sort((a, b) => a.distance - b.distance);
      default:
        return sorted;
    }
  };

  const handleFilterChange = (type, value) => setFilters({ ...filters, [type]: value });
  const handleSort = (value) => setSortBy(value);
  const toggleAdvancedFilters = () => setShowAdvancedFilters(!showAdvancedFilters);
  const clearFilters = () => setFilters({ fees: "", ranking: "", exam: "", distance: "" });

  const applyCollege = (cid) => {
    navigate(`/college/${cid}`);
  };

  return (
    <div className="college-search-container">
      <h1>College Search</h1>
      <div className="filter-container">
        <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)}>
          <option value="">Select Course</option>
          {courses.map((course) => (
            <option key={course} value={course}>
              {course}
            </option>
          ))}
        </select>
        <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
          <option value="">Select City</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
        <select value={sortBy} onChange={(e) => handleSort(e.target.value)}>
          <option value="ranking">Sort by Ranking</option>
          <option value="fees-low">Fees: Low to High</option>
          <option value="fees-high">Fees: High to Low</option>
          <option value="distance">Distance</option>
        </select>
        <button onClick={toggleAdvancedFilters}>
          {showAdvancedFilters ? "Hide Filters" : "Show Filters"}
        </button>
      </div>

      {showAdvancedFilters && (
        <div className="advanced-filters">
          <select value={filters.fees} onChange={(e) => handleFilterChange("fees", e.target.value)}>
            <option value="">Fees Range</option>
            <option value="0-50K">₹0-50K</option>
            <option value="50K-1L">₹50K-1L</option>
            <option value="1L-2L">₹1L-2L</option>
            <option value="2L-5L">₹2L-5L</option>
            <option value="5L+">₹5L+</option>
          </select>
          <select value={filters.ranking} onChange={(e) => handleFilterChange("ranking", e.target.value)}>
            <option value="">Ranking</option>
            <option value="Top 10">Top 10</option>
            <option value="11-50">11-50</option>
            <option value="51-100">51-100</option>
            <option value="101-200">101-200</option>
            <option value="200+">200+</option>
          </select>
          <select value={filters.exam} onChange={(e) => handleFilterChange("exam", e.target.value)}>
            <option value="">Entrance Exam</option>
            <option value="JEE">JEE</option>
            <option value="CAT">CAT</option>
            <option value="NEET">NEET</option>
            <option value="GATE">GATE</option>
            <option value="CLAT">CLAT</option>
            <option value="MAT">MAT</option>
            <option value="XAT">XAT</option>
            <option value="CMAT">CMAT</option>
          </select>
          <select value={filters.distance} onChange={(e) => handleFilterChange("distance", e.target.value)}>
            <option value="">Distance</option>
            <option value="0-5km">0-5km</option>
            <option value="5-10km">5-10km</option>
            <option value="10-25km">10-25km</option>
            <option value="25-50km">25-50km</option>
            <option value="50km+">50km+</option>
          </select>
          <button onClick={clearFilters}>Clear Filters</button>
        </div>
      )}

     {filteredColleges.length > 0 ? (
  <div className="table-wrapper">
    <table className="college-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>City</th>
              <th>Established</th>
              <th>Type</th>
              <th>NAAC Grade</th>
              <th>NAAC Score</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {college.map((clg) => (
              <tr key={clg.cid}>
                <td>{clg.college_short_name}</td>
                <td>{clg.city}</td>
                <td>{clg.established_year}</td>
                <td>{clg.college_type}</td>
                <td>{clg.naac_grade || "-" }</td>
                <td>{clg.naac_cgpa || "-"}</td>
                <td>
                  <button onClick={() => applyCollege(clg.cid)}>View More</button>
                </td>
              </tr>
            ))}
          </tbody>
         </table>
  </div>
) : (
  <p className="no-data">No colleges found matching your criteria.</p>
)}
    </div>
  );
}
