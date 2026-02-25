const Header = ({ settings, handleSave, isDirty }) => {

  const handleReset = () => {
    localStorage.removeItem("settings");
    localStorage.removeItem("themeColor");
    window.location.reload();
  };

  return (
    <div className="header">
      <div>
        <h1>YATAZ Control Panel</h1>
        <p className="subtitle">Enterprise Configuration Dashboard</p>
      </div>

      <div className="header-right">
        <div className="user-avatar">
          {settings.profile.avatar ? (
            <img src={settings.profile.avatar} alt="avatar" />
          ) : settings.profile.name ? (
            settings.profile.name.charAt(0).toUpperCase()
          ) : (
            "U"
          )}
        </div>

        <button className="export-btn" onClick={handleReset}>
          Reset
        </button>

        <button
          className={`save-btn ${isDirty ? "active-save" : ""}`}
          onClick={handleSave}
        >
          {isDirty ? "Save Changes *" : "Saved"}
        </button>
      </div>
    </div>
  );
};

export default Header;