
import React, { useState } from "react";
import "./Dashboard.css";

function Dashboard() {
  const [activePage, setActivePage] = useState("Overview");

  const menuItems = [
    "Overview",
    "My Profile",
    "My Projects",
    "My Skills",
    "My Blog Posts",
    "Messages",
    "Settings"
  ];

  const renderContent = () => {
    switch (activePage) {
      case "My Profile":
        return (
          <div className="dashboard-card">
            <h2>My Profile</h2>
            <div className="profile-avatar">R</div>
            <p><strong>Name:</strong> Niyonkuru Roger</p>
            <p><strong>Email:</strong> niyonkururoger93@gmail.com</p>
            <p><strong>Role:</strong> Software Developer</p>
            <p><strong>Location:</strong> Rwanda</p>
          </div>
        );

      case "My Projects":
        return (
          <div className="dashboard-card">
            <h2>My Projects</h2>
            <ul>
              <li>Personal Portfolio Website</li>
              <li>Task Manager App</li>
              <li>Weather Dashboard</li>
              <li>Student Management System</li>
              <li>Local Business Website</li>
            </ul>
          </div>
        );

      case "My Skills":
        return (
          <div className="dashboard-card">
            <h2>My Skills</h2>
            {["HTML", "CSS", "JavaScript", "React", "Git & GitHub", "UI/UX Design"].map(skill => (
              <p className="skill-item" key={skill}>{skill}</p>
            ))}
          </div>
        );

      case "My Blog Posts":
        return (
          <div className="dashboard-card">
            <h2>My Blog Posts</h2>
            <p>Getting Started with Web Development</p>
            <p>My Journey Learning React</p>
            <p>Why Every Developer Needs a Portfolio</p>
          </div>
        );

      case "Messages":
        return (
          <div className="dashboard-card">
            <h2>Messages</h2>
            <p>You currently have 5 messages.</p>
            <p>Messages will appear here when visitors contact you.</p>
          </div>
        );

      case "Settings":
        return (
          <div className="dashboard-card">
            <h2>Settings</h2>
            <p>Account settings</p>
            <p>Profile settings</p>
            <p>Website preferences</p>
          </div>
        );

      default:
        return (
          <>
            <div className="welcome-card">
              <h1>Welcome back, Roger!</h1>
              <p>Manage your portfolio from one place.</p>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <h3>10</h3>
                <p>Projects</p>
              </div>
              <div className="stat-card">
                <h3>6</h3>
                <p>Skills</p>
              </div>
              <div className="stat-card">
                <h3>5</h3>
                <p>Blog Posts</p>
              </div>
              <div className="stat-card">
                <h3>5</h3>
                <p>Messages</p>
              </div>
            </div>

            <div className="dashboard-card">
              <h2>About My Work</h2>
              <p>
                I am Niyonkuru Roger, a student learning software
                development and building useful digital projects.
              </p>
              <h3>Technologies</h3>
              <p>HTML, CSS, JavaScript, React and GitHub.</p>
            </div>
          </>
        );
    }
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="dashboard-logo">Roger<span>.</span></h2>

        <p className="menu-title">MAIN MENU</p>

        {menuItems.map(item => (
          <button
            key={item}
            className={`sidebar-link ${activePage === item ? "active" : ""}`}
            onClick={() => setActivePage(item)}
          >
            {item}
          </button>
        ))}

        <button
          className="logout-button"
          onClick={() => window.location.href = "/"}
        >
          ← Back to Portfolio
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h2>{activePage}</h2>
            <p>Welcome to your personal dashboard.</p>
          </div>

          <div className="admin-profile">
            <div className="admin-avatar">R</div>
            <div>
              <strong>Roger</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        {renderContent()}

        <footer className="dashboard-footer">
          © 2026 Roger Portfolio. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
