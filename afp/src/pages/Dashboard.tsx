import React from 'react';

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome to your dashboard</p>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Active Projects</h3>
          <p className="stat">0</p>
        </div>

        <div className="dashboard-card">
          <h3>Completed Projects</h3>
          <p className="stat">0</p>
        </div>

        <div className="dashboard-card">
          <h3>Total Earnings</h3>
          <p className="stat">$0</p>
        </div>

        <div className="dashboard-card">
          <h3>Pending Proposals</h3>
          <p className="stat">0</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
