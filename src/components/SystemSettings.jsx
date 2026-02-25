import { useEffect } from "react";

const SystemSettings = ({ data, setSettings }) => {

  const toggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      system: { ...prev.system, [key]: !prev.system[key] },
    }));
  };

  useEffect(() => {
    if (data.darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [data.darkMode]);

  useEffect(() => {
    const savedColor = localStorage.getItem("themeColor");
    if (savedColor) {
      document.documentElement.style.setProperty("--primary", savedColor);
    }
  }, []);

  const handleColorChange = (e) => {
    const color = e.target.value;
    document.documentElement.style.setProperty("--primary", color);
    localStorage.setItem("themeColor", color);
  };

  return (
    <div className="card">
      <h2>System Configuration</h2>

      <div className="toggle-row">
        <span>Dark Mode</span>
        <label className="switch">
          <input
            type="checkbox"
            checked={data.darkMode}
            onChange={() => toggle("darkMode")}
          />
          <span className="slider"></span>
        </label>
      </div>

      <div className="toggle-row">
        <span>Auto Backup</span>
        <label className="switch">
          <input
            type="checkbox"
            checked={data.autoBackup}
            onChange={() => toggle("autoBackup")}
          />
          <span className="slider"></span>
        </label>
      </div>

      <label>Theme Color</label>
      <input type="color" onChange={handleColorChange} />
    </div>
  );
};

export default SystemSettings;