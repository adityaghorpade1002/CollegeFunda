import React from "react";
import "./studygoal.css";

const studyGoals = [
  {
    title: "Engineering",
    colleges: 6337,
    courses: ["BE/B.Tech", "Diploma in Engineering", "ME/M.Tech"],
    icon: "👷‍♂️"
  },
  {
    title: "Management",
    colleges: 7916,
    courses: ["MBA/PGDM", "BBA/BMS", "Executive MBA"],
    icon: "📈"
  },
  {
    title: "Commerce",
    colleges: 5050,
    courses: ["B.Com", "M.Com"],
    icon: "🛒"
  },
  {
    title: "Arts",
    colleges: 5699,
    courses: ["BA", "MA", "BFA", "BSW"],
    icon: "🎨"
  },
  {
    title: "Medical",
    colleges: 3200,
    courses: ["MBBS", "BDS", "BPT"],
    icon: "💊"
  },
  {
    title: "Science",
    colleges: 4123,
    courses: ["B.Sc", "M.Sc", "B.Sc (Hons)"],
    icon: "🔬"
  },
  {
    title: "Humanities",
    colleges: 2870,
    courses: ["BA", "MA", "MSW"],
    icon: "📚"
  },
  {
    title: "Law",
    colleges: 1800,
    courses: ["LLB", "LLM", "BA LLB"],
    icon: "⚖️"
  },
  {
    title: "Pharmacy",
    colleges: 2100,
    courses: ["B.Pharm", "M.Pharm", "D.Pharm"],
    icon: "💊"
  },
  {
    title: "Architecture",
    colleges: 950,
    courses: ["B.Arch", "M.Arch"],
    icon: "🏛️"
  }
];

const StudyGoal = () => {
  return (
    <div className="studygoal-container">
      <h2>Select Your Study Goal</h2>
      <div className="card-grid">
        {studyGoals.map((goal, index) => (
          <div className="study-card" key={index}>
            <div className="icon">{goal.icon}</div>
            <h3>{goal.title}</h3>
            <p>{goal.colleges} Colleges</p>
            <ul>
              {goal.courses.map((course, idx) => (
                <li key={idx}>
                  <a href="#">{course}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudyGoal;
