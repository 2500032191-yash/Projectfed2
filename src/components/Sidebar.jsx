const Sidebar = ({ active, setActive }) => {
  const menu = [
    "dashboard",
    "profile",
    "system",
    "notifications",
    "security",
  ];

  return (
    <div className="sidebar">
      <h2 className="logo">YATAZ</h2>
      <ul>
        {menu.map((item) => (
          <li
            key={item}
            className={active === item ? "active" : ""}
            onClick={() => setActive(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;