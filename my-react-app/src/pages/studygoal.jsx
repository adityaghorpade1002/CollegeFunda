import React, { useEffect, useState } from "react";
import "./studygoal.css";
import { Link } from 'react-router-dom';
import { getProgram } from "../api/Programme";
import { BookOpen, Building2 } from 'lucide-react'; // 👈 Import icons

const StudyGoal = () => {
  const [programmes, setProgrammes] = useState([]);
  
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const programData = await getProgram();
        setProgrammes(programData || []);
      } catch (err) {
        console.log(err);
      }
    };
    loadInitialData();
  }, []);

  return (
    <div className="studygoal-container">
      <h2>Select Your Study Goal</h2>
      <div className="card-grid">
        {programmes.map((prog) => (
          <Link 
            to={`/search?q=${encodeURIComponent(prog.programme_name)}`} 
            className="study-card-link" 
            key={prog.pid}
          >
            {/* The card content is now more detailed */}
            <div className="study-card">
              <div className="card-content">
                <div className="card-icon">🎓</div>
                <h3>{prog.programme_name}</h3>
              </div>
              <div className="card-stats">
                <div className="stat-item">
                  <BookOpen size={16} />
                  <span>{prog.total_courses} Courses</span>
                </div>
                <div className="stat-item">
                  <Building2 size={16} />
                  <span>{prog.total_colleges} Colleges</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default StudyGoal;