import React from "react";
import { Link } from "react-router-dom";

// Define the colors for clarity
const DARK_BG = "#333";
const LIGHT_TEXT = "#fff";
const GOLD_ACCENT = "#bfa23d"; // The gold used for hover

const Footer = () => {
  // Styles for the inner links container for responsiveness
  const linksContainerStyle = {
    display: "flex",
    gap: "2rem",
    // Base style: links in a row (desktop)
    flexDirection: "row",
    // Flex-wrap allows links to wrap onto a new line if the screen is too narrow
    flexWrap: "wrap", 
    justifyContent: "center",
    alignItems: "center",
    // Add margin/padding adjustment for small screen wrapping
    padding: "0 10px", 
  };
  
  // Style for individual links
  const linkStyle = {
    color: LIGHT_TEXT,
    textDecoration: "none",
    transition: "color 0.3s",
    // Add some padding to increase touch area on mobile
    padding: "5px 10px", 
    whiteSpace: "nowrap", // Prevents words in the link from breaking
    textAlign: "center",
  };

  // Hover handlers for Gold accent
  const handleMouseEnter = (e) => (e.target.style.color = GOLD_ACCENT);
  const handleMouseLeave = (e) => (e.target.style.color = LIGHT_TEXT);

  return (
    <footer
      style={{
        background: DARK_BG,
        color: LIGHT_TEXT,
        // Use flexible vertical padding
        padding: "1.5rem 1rem", 
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem", // Increased gap between sections for readability
        minHeight: "100px",
        fontSize: "1rem",
        letterSpacing: "0.5px",
        boxShadow: "0 -3px 10px rgba(0,0,0,0.2)",
      }}
    >
      {/* Container for Links (will wrap on small screens) */}
      <div style={linksContainerStyle}>
        <Link
          to="/privacy-policy"
          style={linkStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          Privacy Policy
        </Link>
        <Link
          to="/terms-conditions"
          style={linkStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          Terms & Conditions
        </Link>
        
      </div>
      
      {/* Copyright Text */}
      <div
        style={{ 
          fontSize: "0.85rem", 
          color: "#ccc", 
          textAlign: "center", // Ensures text is centered if it wraps
          padding: "0 10px" // Prevents overflow on very narrow screens
        }}
      >
        © {new Date().getFullYear()} Aishwarya Gold. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;