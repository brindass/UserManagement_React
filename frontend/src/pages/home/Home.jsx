import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../features/auth/authSlice";
import "./Home.css";

export default function Home() {
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/"); // redirect to login after logout
  };

  return (
    <div className="home-container">
      {/* Top bar */}
      <header className="home-header">
        <nav className="nav-links">
          <Link to="/profile" className="profile-link">Profile</Link>
        </nav>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </header>

      {/* Main content */}
      <main className="home-content">
        <h1>Welcome to Home Page.. , {auth.user?.first_name || "User"} </h1>
        
      </main>
    </div>
  );
}
