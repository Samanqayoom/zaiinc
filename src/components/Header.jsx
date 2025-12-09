import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/companylogo.jpg";
import "./Header.css";

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="site-header">
      {/* Logo */}
      <div className="site-branding">
        <Link to="/" className="site-title">
          <img src={logo} alt="Site Logo" />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="site-navigation" aria-label="Main Menu">
        <ul className="menu">
          <li className="menu-item"><Link to="/">Home</Link></li>
          <li className="menu-item"><Link to="/federal-government">Federal Government</Link></li>
          <li className="menu-item"><Link to="/about-us">About Us</Link></li>
          <li className="menu-item"><Link to="/services">Services</Link></li>

          {/* Business Solution Dropdown */}
          <li
            className="menu-item dropdown"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <span className="dropdown-link">
              Business Solution{" "}
              <span className={`arrow ${dropdownOpen ? "open" : ""}`}>&#9662;</span>
            </span>

            {dropdownOpen && (
              <ul className="dropdown-menu">
                {/* ✅ No nested dropdown anymore */}
                <li><Link to="/solutions/digital-transformation">Digital Transformation</Link></li>
                <li><Link to="/solutions/business-consulting">Business Consulting</Link></li>
                <li><Link to="/solutions/bpr">Business Process Re-Engineering</Link></li>
                <li><Link to="/solutions/bpa">Business Process Automation (BPA)</Link></li>
                <li><Link to="/solutions/sap-erp">SAP Business One ERP Solutions</Link></li>
                <li><Link to="/solutions/it-support">Business IT Support</Link></li>
                <li><Link to="/solutions/it-services">IT Services</Link></li>
              </ul>
            )}
          </li>

          <li className="menu-item"><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
