import React, { useState } from "react";
import { Link } from "react-router-dom";
// Using a basic react-icon for the hamburger menu
import { FaBars, FaTimes } from "react-icons/fa";

// Define the Golden Gradient
const GOLD_GRADIENT = "linear-gradient(90deg, #bfa23d, #f2d16b)";
const GOLD_ACCENT = "#f2d16b"; // A lighter gold for accents

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Style for the individual links (used in both desktop and mobile views)
  const linkStyle = {
    color: "#fff",
    textDecoration: "none",
    margin: "0 0.8rem",
    fontWeight: "500",
    transition: "color 0.3s",
    // Base style for mobile links (will be overridden by the list style)
    padding: '0', 
    display: 'inline',
  };

  // State Handler for Hover Effect (Black text on hover)
  const handleHover = (e, enter) => {
    e.target.style.color = enter ? "#000" : "#fff"; // Hovering over white/gold background links turns them black
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Styles for responsiveness
  const breakpoint = '768px'; // Define a breakpoint for the inline style logic

  // --- Style Objects ---

  // 1. Base Navbar Container Style
  const navStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    background: GOLD_GRADIENT,
    color: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    // Max-width control for large screens (optional, but good practice)
    width: '100%', 
  };

  // 2. Desktop/Links Container Style (Visible on large screens, hidden on small)
  const desktopLinksStyle = {
    display: window.innerWidth > parseInt(breakpoint) ? "flex" : "none", // Desktop view
    alignItems: "center",
  };
  
  // 3. Mobile Hamburger Menu Toggle Style
  const menuToggleStyle = {
    display: window.innerWidth <= parseInt(breakpoint) ? "block" : "none", // Mobile view
    cursor: "pointer",
    fontSize: "1.5rem",
    color: '#fff', // White icon color
  };

  // 4. Mobile Dropdown Menu Style (Appears when isOpen is true)
  const mobileMenuStyle = {
    display: isOpen ? "flex" : "none",
    flexDirection: "column",
    position: "absolute",
    top: "100%", // Below the main navbar
    left: 0,
    width: "100%",
    backgroundColor: "black", // Black background for the dropdown
    boxShadow: "0 8px 16px rgba(0,0,0,0.5)",
    padding: "1rem 0",
    zIndex: 999,
  };

  // 5. Mobile Link Style (overrides base linkStyle for the dropdown)
  const mobileLinkStyle = {
    color: "#fff",
    textDecoration: "none",
    padding: "0.8rem 2rem",
    fontWeight: "500",
    transition: "background-color 0.3s",
    display: 'block', // Make links take full width
  };
  
  // Mobile Link Hover Handler (Gold background on hover)
  const handleMobileHover = (e, enter) => {
    e.target.style.backgroundColor = enter ? GOLD_ACCENT : 'black';
    e.target.style.color = enter ? 'black' : '#fff'; // Dark text on light gold background
  };


  return (
    <nav style={navStyle}>
      {/* Left side - Brand */}
      <div
        style={{
          fontWeight: "bold",
          fontSize: "1.5rem",
          letterSpacing: "1px",
          color: "#fff",
        }}
      >
        Aishwarya Gold Company
      </div>

      {/* Right side - Links (Desktop View) */}
      <div style={desktopLinksStyle}>
        <Link
          to="/"
          style={linkStyle}
          onMouseEnter={(e) => handleHover(e, true)}
          onMouseLeave={(e) => handleHover(e, false)}
        >
          Home
        </Link>
        <Link
          to="/privacy-policy"
          style={linkStyle}
          onMouseEnter={(e) => handleHover(e, true)}
          onMouseLeave={(e) => handleHover(e, false)}
        >
          Privacy Policy
        </Link>
        <Link
          to="/terms-conditions"
          style={linkStyle}
          onMouseEnter={(e) => handleHover(e, true)}
          onMouseLeave={(e) => handleHover(e, false)}
        >
          Terms & Conditions
        </Link>
        {/* <Link
          to="/contact-us"
          style={linkStyle}
          onMouseEnter={(e) => handleHover(e, true)}
          onMouseLeave={(e) => handleHover(e, false)}
        >
          Contact Us
        </Link> */}
        <Link
          to="/delete-account"
          style={linkStyle}
          onMouseEnter={(e) => handleHover(e, true)}
          onMouseLeave={(e) => handleHover(e, false)}
        >
          Delete Account
        </Link>
      </div>

      {/* Hamburger Menu Toggle (Mobile View) */}
      <div style={menuToggleStyle} onClick={toggleMenu}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Mobile Dropdown Menu */}
      <div style={mobileMenuStyle}>
        <Link
          to="/"
          style={mobileLinkStyle}
          onClick={toggleMenu} // Close menu on click
          onMouseEnter={(e) => handleMobileHover(e, true)}
          onMouseLeave={(e) => handleMobileHover(e, false)}
        >
          Home
        </Link>
        <Link
          to="/privacy-policy"
          style={mobileLinkStyle}
          onClick={toggleMenu}
          onMouseEnter={(e) => handleMobileHover(e, true)}
          onMouseLeave={(e) => handleMobileHover(e, false)}
        >
          Privacy Policy
        </Link>
        <Link
          to="/terms-conditions"
          style={mobileLinkStyle}
          onClick={toggleMenu}
          onMouseEnter={(e) => handleMobileHover(e, true)}
          onMouseLeave={(e) => handleMobileHover(e, false)}
        >
          Terms & Conditions
        </Link>
        <Link
          to="/contact-us"
          style={mobileLinkStyle}
          onClick={toggleMenu}
          onMouseEnter={(e) => handleMobileHover(e, true)}
          onMouseLeave={(e) => handleMobileHover(e, false)}
        >
          Contact Us
        </Link>
        <Link
          to="/delete-account"
          style={mobileLinkStyle}
          onClick={toggleMenu}
          onMouseEnter={(e) => handleMobileHover(e, true)}
          onMouseLeave={(e) => handleMobileHover(e, false)}
        >
          Delete Account
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;