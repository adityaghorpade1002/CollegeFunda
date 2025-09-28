import { useParams } from "react-router-dom";
import { Star } from "lucide-react";
import Navbar from "./Navbar";
import { useState, useEffect } from "react"; // 👈 1. Import useEffect
import { useAuth } from "../context/AuthContext"; // 👈 2. Import your useAuth hook
import { logCollegeView } from "../api/Lead";

import './CollegeInfoPage.css';
import { universities } from "./TopUniversities";
// ✅ Correct everywhere
import Placement from './Placement'; // ✅ Correct
import Info from './Info'; // ✅ Correct
import CourseInfoModule from './CourseInfoModule'; // ✅ Correct
import Recruiters from './Recruiters'; // ✅ Correct
import CollegeRanks from './CollegeRanks';
import ReviewPage from './ReviewPage';
import CollegeCard from './CollegeCard';
import Facilities from './Facilities';
import CampusGallery from './CampusGallery';
import Department  from "./Department";
import Hostel  from "./Hostel";
import Faculty  from "./Faculty";
import Cutoff from "./Cutoff";
import Admissions from "./Admissions";


import { Info as InfoIcon, BookOpen, UserCheck, Star as StarIcon, Layers, TrendingUp, Briefcase, Award, Image, Gift, Users, Home } from "lucide-react";



const tabs = [
{ name: "Info", icon: <InfoIcon size={16}/> },

  { name: "Courses & Fees", icon: <BookOpen size={16}/> },
  { name: "Admission", icon: <UserCheck size={16}/> },
  { name: "Reviews", icon: <Star size={16}/> },
  { name: "Departments", icon: <Layers size={16}/> },
  { name: "Cutoff", icon: <TrendingUp size={16}/> },
  { name: "Placement", icon: <Briefcase size={16}/> },
  { name: "Rankings", icon: <Award size={16}/> },
  { name: "Gallery", icon: <Image size={16}/> },
  { name: "Facilities", icon: <Gift size={16}/> },
  { name: "Faculty", icon: <Users size={16}/> },
  { name: "Hostel", icon: <Home size={16}/> },
];



export default function CollegeInfoPage() {
  const { cid } = useParams(); 
  const { isAuthenticated, student } = useAuth(); 
  const [activeTab, setActiveTab] = useState("Info");
  const [showAll, setShowAll] = useState(true);

   useEffect(() => {
    // This function will run once when the component loads.
    const recordView = async () => {
      // ONLY proceed if the user is logged in AND we have all the required IDs.
      if (isAuthenticated && student && student.id && cid) {
        console.log(`Logging view for student: ${student.id}, college: ${cid}`);
        await logCollegeView(student.id, cid);
      }
    };

    recordView(); // Call the async function

    // The dependency array ensures this effect runs only when these values change.
  }, [isAuthenticated, student, cid]);
  
   const university = universities[1];
  if (!university) {
    return <p>College not found</p>;
  }



  return (
    
    <div className="college-page">
      {/* <Navbar /> */}
      
      <CollegeCard cid={cid} />

      

   <div className="tab-controls">
  {tabs.map((tab) => (
    <button
      key={tab.name}
      className={`tab-button ${activeTab === tab.name && !showAll ? "active" : ""}`}
      onClick={() => {
        setActiveTab(tab.name);
        if (tab.name === "Info") {
          setShowAll(true);
        } else {
          setShowAll(false);
        }
      }}
    >
      <span className="tab-icon">{tab.icon}</span>
      {tab.name}
    </button>
  ))}

  {activeTab !== "Info" && (
    <button className="tab-button show-all-btn" onClick={() => setShowAll(true)}>
      Show All
    </button>
  )}
</div>



      <div className="tab-content">

         {(showAll || activeTab === "Info") && (
        <Info  university={university} activeTab={activeTab} showAll={showAll} />
  
)}



        {(showAll || activeTab === "Courses & Fees") && (

<CourseInfoModule collegeId={cid} activeTab={activeTab} showAll={showAll} />


)}

 {(showAll || activeTab === "Reviews") && (

<ReviewPage collegeId={cid} university={university} activeTab={activeTab} showAll={showAll} />
)}
{(showAll || activeTab === "Gallery") && (

<CampusGallery  collegeId={cid} university={university} activeTab={activeTab} showAll={showAll} />
)}
{(showAll || activeTab === "Departments") && (

<Department  university={university} activeTab={activeTab} showAll={showAll} />
)}
  {(showAll || activeTab === "Cutoff") && (

<Cutoff collegeId={cid}  />
)}   
 

{(showAll || activeTab === "Placement") && (
  <>
    <Placement collegeId={cid}  />
  </>
)}
{(showAll || activeTab === "Admission") && (
  <>
    <Admissions collegeId={cid}  />
  </>
)}

 

   {/* {(showAll || activeTab === "Rankings") && (
  <CollegeRanks  university={university} activeTab={activeTab} showAll={showAll} />
)} */}

 {(showAll || activeTab === "Facilities") && (
  <Facilities  collegeId={cid}  university={university} activeTab={activeTab} showAll={showAll} />
)}

 {(showAll || activeTab === "Hostel") && (
  <Hostel  university={university} activeTab={activeTab} showAll={showAll} />
)}


 {(showAll || activeTab === "Faculty") && (
  <Faculty collegeId={cid}  />
)}

      
      </div>

      <div className="action-buttons">
        <button className="apply-button">Apply Now</button>
        <button className="brochure-button">Download Brochure</button>
      </div>
    </div>
  );
}
