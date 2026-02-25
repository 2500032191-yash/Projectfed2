const ProfileSettings = ({ data, setSettings }) => {
  const handleChange = (e) => {
    setSettings((prev) => ({
      ...prev,
      profile: { ...prev.profile, [e.target.name]: e.target.value },
    }));
  };

  const handleAvatar = (e) => {
    const reader = new FileReader();
    reader.onload = () => {
      setSettings((prev) => ({
        ...prev,
        profile: { ...prev.profile, avatar: reader.result },
      }));
    };
    if (e.target.files[0]) {
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="card">
      <h2>Profile Settings</h2>

      <label>Name</label>
      <input name="name" value={data.name} onChange={handleChange} />

      <label>Email</label>
      <input name="email" value={data.email} onChange={handleChange} />

      <label>Role</label>
      <select name="role" value={data.role} onChange={handleChange}>
        <option>Admin</option>
        <option>Manager</option>
        <option>User</option>
      </select>

      <label>Upload Avatar</label>
      <input type="file" onChange={handleAvatar} />
    </div>
  );
};

export default ProfileSettings;