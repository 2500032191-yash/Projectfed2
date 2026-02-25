import { useState, useEffect } from "react";

const Dashboard = ({ settings }) => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [quote, setQuote] = useState("");

  const quotes = [
    "Success is built daily.",
    "Innovation drives growth.",
    "Stay consistent.",
    "Small steps matter.",
    "Think big. Act smart.",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);

    return () => clearInterval(interval);
  }, []);

  const completion =
    Object.values(settings.notifications).filter(Boolean).length * 15 +
    (settings.system.darkMode ? 20 : 0) +
    (settings.system.autoBackup ? 20 : 0) +
    (settings.profile.name ? 15 : 0) +
    (settings.profile.email ? 15 : 0);

  return (
    <>
      <div className="card">
        <h2>Setup Progress</h2>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${completion}%` }}
          ></div>
        </div>
        <p>{completion}% Configuration Completed</p>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>User Role</h3>
          <span
            className={`role-badge ${settings.profile.role.toLowerCase()}`}
          >
            {settings.profile.role}
          </span>
        </div>

        <div className="stat-card">
          <h3>Dark Mode</h3>
          <p>{settings.system.darkMode ? "Enabled" : "Disabled"}</p>
        </div>

        <div className="stat-card">
          <h3>Auto Backup</h3>
          <p>{settings.system.autoBackup ? "Active" : "Inactive"}</p>
        </div>

        <div className="stat-card">
          <h3>Notifications Enabled</h3>
          <p>
            {Object.values(settings.notifications).filter(Boolean).length}
          </p>
        </div>
      </div>

      <div className="card">
        <h2>Quick Tools</h2>
        <p><strong>Live Time:</strong> {time}</p>
        <p><strong>Motivation:</strong> {quote}</p>
        <div className="status-indicator">
          <span className="dot"></span> System Running Smoothly
        </div>
      </div>

      <div className="card">
        <h2>System Health</h2>
        <p>CPU Usage: 32%</p>
        <p>Memory Usage: 58%</p>
        <p>Server Status: 🟢 Online</p>
        <p>Security Status: 🔒 Secure</p>
      </div>
    </>
  );
};

export default Dashboard;