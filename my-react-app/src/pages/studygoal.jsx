import React, { useEffect, useState } from "react";
import "./studygoal.css";
import "../api/Programme";
import { getProgram } from "../api/Programme";


const StudyGoal = () => {
  const [programmes, setProgrammes] = useState([]);
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const program = await getProgram();
        setProgrammes(program);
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
        {programmes.map((prog, index) => (
          <div className="study-card" key={index}>
            <h3>{prog.programme_name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudyGoal;
