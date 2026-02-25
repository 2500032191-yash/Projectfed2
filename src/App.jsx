import { useState, useEffect, useRef } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import ProfileSettings from "./components/ProfileSettings";
import SystemSettings from "./components/SystemSettings";
import NotificationSettings from "./components/NotificationSettings";
import SecuritySettings from "./components/SecuritySettings";
import ActivityLog from "./components/ActivityLog";
import "./App.css";

function App() {
  const [active, setActive] = useState("dashboard");
  const [toast, setToast] = useState("");
  const [logs, setLogs] = useState([]);
  const [isDirty, setIsDirty] = useState(false);

  const initialSettings = {
    profile: { name: "", email: "", role: "Admin", avatar: "" },
    system: { darkMode: false, autoBackup: true },
    notifications: { email: true, sms: false, push: true },
  };

  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("settings");
    return saved ? JSON.parse(saved) : initialSettings;
  });

  const previousSettings = useRef(settings);

  useEffect(() => {
    if (JSON.stringify(previousSettings.current) !== JSON.stringify(settings)) {
      setIsDirty(true);
    }
  }, [settings]);

  const handleSave = () => {
    localStorage.setItem("settings", JSON.stringify(settings));
    previousSettings.current = settings;
    setIsDirty(false);
    setLogs((prev) => [
      ...prev,
      "Settings saved at " + new Date().toLocaleTimeString(),
    ]);
    setToast("Settings Saved Successfully ✅");
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.ctrlKey && e.key === "s") {
        e.preventDefault();
        handleSave();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const renderContent = () => {
    switch (active) {
      case "dashboard":
        return (
          <>
            <Dashboard settings={settings} />
            <ActivityLog logs={logs} />
          </>
        );
      case "profile":
        return (
          <ProfileSettings data={settings.profile} setSettings={setSettings} />
        );
      case "system":
        return (
          <SystemSettings data={settings.system} setSettings={setSettings} />
        );
      case "notifications":
        return (
          <NotificationSettings
            data={settings.notifications}
            setSettings={setSettings}
          />
        );
      case "security":
        return <SecuritySettings />;
      default:
        return null;
    }
  };

  return (
    <div className="app fade-page">
      <Sidebar active={active} setActive={setActive} />
      <div className="main">
        <Header
          settings={settings}
          handleSave={handleSave}
          isDirty={isDirty}
        />
        <div className="content">{renderContent()}</div>
        <footer className="footer">
          YATAZ © 2026 | Smart Configuration Platform | v1.0.0
        </footer>
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;