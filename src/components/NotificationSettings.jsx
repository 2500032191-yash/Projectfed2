const NotificationSettings = ({ data, setSettings }) => {

  const toggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: !prev.notifications[key],
      },
    }));
  };

  return (
    <div className="card">
      <h2>Notification Preferences</h2>

      {Object.keys(data).map((key) => (
        <div className="toggle-row" key={key}>
          <span>{key.toUpperCase()}</span>
          <label className="switch">
            <input
              type="checkbox"
              checked={data[key]}
              onChange={() => toggle(key)}
            />
            <span className="slider"></span>
          </label>
        </div>
      ))}
    </div>
  );
};

export default NotificationSettings;