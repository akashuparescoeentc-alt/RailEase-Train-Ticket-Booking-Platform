import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#003366" }}>
      <div className="container">
        
        {/* Logo / Brand */}
        <Link className="navbar-brand" to="/">
          🚆 IRCTC Railways
        </Link>

        {/* Hamburger menu button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu items */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link active" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Trains
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/tickets">
                My Tickets
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="#">
                Login
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
