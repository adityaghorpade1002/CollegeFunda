import React from 'react';
import './StudyGoals.css';

const studyGoals = [
  {
    icon: '👷‍♂️', // You can replace with an actual SVG or FontAwesome icon
    title: 'Engineering',
    colleges: 6337,
    courses: ['BE/B.Tech', 'Diploma in Engineering', 'ME/M.Tech']
  },
  {
    icon: '📈',
    title: 'Management',
    colleges: 7916,
    courses: ['MBA/PGDM', 'BBA/BMS', 'Executive MBA']
  },
  {
    icon: '🛒',
    title: 'Commerce',
    colleges: 5050,
    courses: ['B.Com', 'M.Com']
  },
  {
    icon: '🎨',
    title: 'Arts',
    colleges: 5699,
    courses: ['BA', 'MA', 'BFA', 'BSW']
  },
  // Add more cards as needed
];

export default function StudyGoals() {
  return (
    <div className="study-goal-section">
      <h2>Select Your Study Goal</h2>
      <div className="cards-container">
        {studyGoals.map((goal, index) => (
          <div className="goal-card" key={index}>
            <div className="icon-circle">{goal.icon}</div>
            <h3>{goal.title}</h3>
            <p className="college-count">{goal.colleges} Colleges</p>
            <ul className="course-list">
              {goal.courses.map((course, i) => (
                <li key={i}>{course}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
