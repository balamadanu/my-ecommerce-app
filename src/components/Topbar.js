import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Topbar() {
  const [profileOpen, setProfileOpen] = useState(false);
    const navigate = useNavigate();
    const { logout } = useAuth();
  
    const handleLogout = () =>{
      setProfileOpen(false);
      logout();
      navigate("/login", {replace: true});
    };
    
  return <header className="topbar">
  <button className="btn btn-light d-lg-none" aria-label="Menu">
    <i className="bi bi-list"></i>
  </button>

  <div className="search-box">
    <i className="bi bi-search"></i>
    <input placeholder="Search anything..." aria-label="Search" />
  </div>

  <div className="topbar-actions">

    {/* Notifications */}
    <button className="icon-button" aria-label="Notifications">
      <i className="bi bi-bell"></i>
      <span className="notification-dot"></span>
    </button>

    {/* Profile Dropdown */}
    <div className="profile profile-dropdown">

      <button
        type="button"
        className="profile-trigger"
        onClick={() => setProfileOpen(!profileOpen)}
        aria-expanded={profileOpen}
      >
        <div className="avatar">AM</div>

        <div className="d-none d-sm-block text-start">
          <b>Admin Manager</b>
          <small>Administrator</small>
        </div>

        <i className="bi bi-chevron-down small text-secondary"></i>
      </button>

      {profileOpen && (
        <div className="profile-menu">

          <button onClick={() => navigate("/profile")}>
            <i className="bi bi-person"></i>
            My Profile
          </button>

          <button onClick={() => navigate("/settings")}>
            <i className="bi bi-gear"></i>
            Account Settings
          </button>

          <button onClick={() => navigate("/change-password")}>
            <i className="bi bi-lock"></i>
            Change Password
          </button>

          <button onClick={() => navigate("/help")}>
            <i className="bi bi-question-circle"></i>
            Help & Support
          </button>

          <div className="profile-menu-divider"></div>

          <button className="logout-option" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right"></i>
            Logout
          </button>

        </div>
      )}

    </div>
  </div>
</header>;
}