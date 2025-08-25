import React from 'react';
import './CollegeAdminPanel.css';

const colleges = [
  {
    name: 'Stanford University',
    location: 'Stanford, CA',
    established: 1885,
    students: '17,249',
    ranking: '#1',
    type: 'Private',
  },
  {
    name: 'MIT',
    location: 'Cambridge, MA',
    established: 1861,
    students: '11,934',
    ranking: '#2',
    type: 'Private',
  },
  {
    name: 'UC Berkeley',
    location: 'Berkeley, CA',
    established: 1868,
    students: '45,057',
    ranking: '#22',
    type: 'Public',
  },
];

const CollegeAdminPanel = () => {
  return (
    <div className="panel">
      <header className="navbar">
        <div className="logo">🏛 College Administration Panel</div>
        <div className="nav-tabs">
          <button className="active-tab">📊 Dashboard</button>
          <button>🏫 All Colleges</button>
          <button>➕ Add College</button>
        </div>
        <div className="admin-info">Welcome, Admin</div>
      </header>

      <div className="summary">
        <div className="card blue">
          <p>Total Colleges</p>
          <h2>3</h2>
        </div>
        <div className="card green">
          <p>Total Students</p>
          <h2>74,240</h2>
        </div>
        <div className="card purple">
          <p>Total Programs</p>
          <h2>253</h2>
        </div>
        <div className="card orange">
          <p>Avg Ranking</p>
          <h2>9</h2>
        </div>
      </div>

      <div className="table-section">
        <h3>Recent Colleges</h3>
        <table>
          <thead>
            <tr>
              <th>College</th>
              <th>Location</th>
              <th>Students</th>
              <th>Ranking</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {colleges.map((college, index) => (
              <tr key={index}>
                <td>
                  <strong>{college.name}</strong>
                  <div className="est">Est. {college.established}</div>
                </td>
                <td>{college.location}</td>
                <td>{college.students}</td>
                <td><span className="badge rank">{college.ranking}</span></td>
                <td>
                  <span className={`badge ${college.type === 'Private' ? 'private' : 'public'}`}>
                    {college.type}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CollegeAdminPanel;
