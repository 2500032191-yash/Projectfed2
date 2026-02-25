const ActivityLog = ({ logs }) => {
  return (
    <div className="card">
      <h2>Activity Log</h2>
      <ul className="log-list">
        {logs.slice(-5).map((log, i) => (
          <li key={i}>{log}</li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityLog;