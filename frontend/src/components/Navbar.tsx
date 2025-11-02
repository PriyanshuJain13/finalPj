import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

interface NavbarProps {
  isAuthenticated: boolean;
  userRole: string | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  isAuthenticated,
  userRole,
  onLogout,
}) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Arthub
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/search">Search Artwork</Link>
          </li>
          {!isAuthenticated && (
            <>
              <li>
                <Link to="/register">Register</Link>
              </li>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/artist-profile">Artist Signup</Link>
              </li>
            </>
          )}
          {isAuthenticated && userRole === "artist" && (
            <>
              <li>
                <Link to="/my-profile">My Profile</Link>
              </li>
              <li>
                <Link to="/upload-artwork">Upload Artwork</Link>
              </li>
              <li>
                <Link to="/inventory">My Inventory</Link>
              </li>
            </>
          )}
          {isAuthenticated && (
            <>
              <li>
                <Link to="/community">Community</Link>
              </li>
              <li>
                <button className="navbar-logout" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
