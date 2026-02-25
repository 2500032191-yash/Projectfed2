import { useState } from "react";

const SecuritySettings = () => {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");

  const handleUpdate = () => {
    if (!password || !confirm) {
      setMessage("Please fill all fields.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirm) {
      setMessage("Passwords do not match.");
      return;
    }

    localStorage.setItem("userPassword", password);
    setMessage("Password Updated Successfully ✅");
    setPassword("");
    setConfirm("");
  };

  return (
    <div className="card">
      <h2>Security Settings</h2>

      <label>New Password</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <label>Confirm Password</label>
      <input
        type="password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      <button className="save-btn" onClick={handleUpdate}>
        Update Password
      </button>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>
  );
};

export default SecuritySettings;