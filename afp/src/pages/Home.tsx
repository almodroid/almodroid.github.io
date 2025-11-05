import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="home">
      <h1>Advanced Freelancers Portal</h1>
      <p>Welcome to AFP - Your gateway to freelancing success</p>

      <div className="features">
        <div className="feature-card">
          <h3>Find Projects</h3>
          <p>Browse through thousands of projects tailored to your skills</p>
        </div>

        <div className="feature-card">
          <h3>Manage Work</h3>
          <p>Keep track of your ongoing projects and deadlines</p>
        </div>

        <div className="feature-card">
          <h3>Get Paid</h3>
          <p>Secure payment processing for all your completed work</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
