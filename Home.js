import React from "react";
import './home.css';

const Home = () => {
  return (
    <div className="home-container">
      <h1>Welcome to the School Management System</h1>
      <p>
        Manage students, teachers, classes, and more from a single platform.
      </p>
      <div className="home-actions">
        <a href="/students" className="home-link">View Students</a>
        <a href="/teachers" className="home-link">View Teachers</a>
        <a href="/classes" className="home-link">View Classes</a>
        <a href="/reports" className="home-link">View Reports</a>
      </div>
          <footer className="App-footer">
              <p>&copy; 2023 School Management System</p>
          </footer>
    </div>
  );
};

export default Home;