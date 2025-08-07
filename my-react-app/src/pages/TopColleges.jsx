import React, { useRef } from 'react';
import './TopColleges.css';
import {
  FaArrowLeft,
  FaArrowRight,
  FaStar,
  FaLaptopCode,
  FaUniversity,
  FaStethoscope,
  FaBalanceScale,
} from 'react-icons/fa';

const colleges = [
  {
    rank: 1,
    name: 'IIT Bombay - Indian Institute of Technology - [IITB]',
    location: 'Mumbai, Maharashtra',
    rating: '5/5',
    ranking: { value: '#1 out of 150 in India 2025', source: 'NIRF' },
    cutoff: 'JEE-Advanced 2025\nCut off 66',
    deadline: '3 June - 22 Jun 2025',
    fees: '₹2,36,000\n1st Year Fees',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/9/95/IIT_Bombay_Logo.svg/1200px-IIT_Bombay_Logo.svg.png',
  },
  {
    rank: 2,
    name: 'IIT Delhi - Indian Institute of Technology - [IITD]',
    location: 'New Delhi, Delhi NCR',
    rating: '4.9/5',
    ranking: { value: '#2 out of 150 in India 2025', source: 'NIRF' },
    cutoff: 'JEE-Advanced 2025\nCut off 355',
    deadline: '3 June - 22 Jun 2025',
    fees: '₹2,27,750\n1st Year Fees',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e3/IIT_Delhi_Logo.svg/1200px-IIT_Delhi_Logo.svg.png',
  },
  {
    rank: 3,
    name: 'IIT Madras - Indian Institute of Technology - [IITM]',
    location: 'Chennai, Tamil Nadu',
    rating: '4.9/5',
    ranking: { value: '#1 out of 25 in India 2025', source: 'Outlook' },
    cutoff: 'JEE-Advanced 2025\nCut off 5512',
    deadline: '3 June - 22 Jun 2025',
    fees: '₹2,53,417\n1st Year Fees',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6e/IIT_Madras_Logo.svg/1200px-IIT_Madras_Logo.svg.png',
  },
  {
    rank: 4,
    name: 'IIT Kanpur - Indian Institute of Technology - [IITK]',
    location: 'Kanpur, Uttar Pradesh',
    rating: '4.9/5',
    ranking: { value: '#3 out of 269 in India 2025', source: 'India Today' },
    cutoff: 'JEE-Advanced 2025\nCut off 271',
    deadline: '3 June - 22 Jun 2025',
    fees: '₹2,53,120\n1st Year Fees',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6f/IIT_Kanpur_Logo.svg/1200px-IIT_Kanpur_Logo.svg.png',
  },
  {
    rank: 5,
    name: 'IIT Kharagpur - Indian Institute of Technology - [IITKGP]',
    location: 'Kharagpur, West Bengal',
    rating: '4.9/5',
    ranking: { value: '#4 out of 150 in India 2025', source: 'NIRF' },
    cutoff: 'JEE-Advanced 2025\nCut off 953',
    deadline: '3 June - 22 Jun 2025',
    fees: '₹2,30,600\n1st Year Fees',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e5/IIT_Kharagpur_Logo.svg/1200px-IIT_Kharagpur_Logo.svg.png',
  },
  {
    rank: 6,
    name: 'IIT Roorkee - Indian Institute of Technology - [IITR]',
    location: 'Roorkee, Uttarakhand',
    rating: '4.9/5',
    ranking: { value: '#6 out of 25 in India 2025', source: 'Outlook' },
    cutoff: 'JEE-Advanced 2025\nCut off 845',
    deadline: '3 June - 22 Jun 2025',
    fees: '₹2,24,100\n1st Year Fees',
    logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/2/28/IIT_Roorkee_Logo.svg/1200px-IIT_Roorkee_Logo.svg.png',
  },
];
const courses = [
  { icon: <FaLaptopCode />, name: "B.Tech / B.E" },
  { icon: <FaUniversity />, name: "MBA" },
  { icon: <FaStethoscope />, name: "MBBS" },
  { icon: <FaBalanceScale />, name: "LAW" },
  { icon: <FaLaptopCode />, name: "BCA" },
  { icon: <FaUniversity />, name: "MCA" },
  { icon: <FaStethoscope />, name: "BDS" },
  { icon: <FaBalanceScale />, name: "BA LLB" },
  { icon: <FaLaptopCode />, name: "M.Tech" },
  { icon: <FaUniversity />, name: "BBA" },
  { icon: <FaStethoscope />, name: "BHMS" },
  { icon: <FaBalanceScale />, name: "B.Com" },
];

const TopColleges = () => {
  const scrollRef = useRef();

  const scroll = (offset) => {
    scrollRef.current.scrollLeft += offset;
  };

  return (
    <div className="top-colleges-wrapper">
      <h2 className="courses-heading">Top Courses</h2>
      <div className="scroll-wrapper">
        <button className="scroll-btn left" onClick={() => scroll(-200)}>
          <FaArrowLeft />
        </button>

        <div className="courses-scroll" ref={scrollRef}>
          {courses.map((course, index) => (
            <div className="course-card" key={index}>
              <div className="icon">{course.icon}</div>
              <div className="name">{course.name}</div>
            </div>
          ))}
        </div>

        <button className="scroll-btn right" onClick={() => scroll(200)}>
          <FaArrowRight />
        </button>
      </div>

      <h2 className="college-heading">Top Engineering Colleges</h2>

      <table className="college-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>College</th>
            <th>Ranking</th>
            <th>Cutoff</th>
            <th>Application Deadline</th>
            <th>Fees</th>
          </tr>
        </thead>
        <tbody>
          {colleges.map((college, idx) => (
            <tr key={idx}>
              <td>#{college.rank}</td>
              <td>
                <div className="college-info">
                  <img src={college.logo} alt="Logo" className="college-logo" />
                  <div>
                    <strong>{college.name}</strong><br />
                    <span className="location">{college.location}</span> | <span className="rating"><FaStar className="star" /> {college.rating}</span>
                  </div>
                </div>
              </td>
              <td>
                {college.ranking.source && (
                  <img
                    src={
                      college.ranking.source === 'NIRF'
                        ? 'https://upload.wikimedia.org/wikipedia/en/thumb/3/32/NIRF_India.svg/1200px-NIRF_India.svg.png'
                        : college.ranking.source === 'Outlook'
                        ? 'https://upload.wikimedia.org/wikipedia/en/thumb/6/68/Outlook_India_logo.svg/2560px-Outlook_India_logo.svg.png'
                        : 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/India_Today_Logo.svg/1024px-India_Today_Logo.svg.png'
                    }
                    alt={college.ranking.source}
                    className="ranking-logo"
                  />
                )}
                <br />
                {college.ranking.value}
              </td>
              <td style={{ whiteSpace: 'pre-line' }}>{college.cutoff}</td>
              <td>{college.deadline}</td>
              <td style={{ whiteSpace: 'pre-line' }}>{college.fees}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TopColleges;