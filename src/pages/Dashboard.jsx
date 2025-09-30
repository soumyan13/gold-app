import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Dashboard = () => {
  // Styles for the feature cards section for better organization
  const featureSectionStyle = {
    padding: "4rem 2rem",
    backgroundColor: "white", // White background for this section
    textAlign: "center",
  };

  const sectionHeaderStyle = {
    fontSize: "2.25rem",
    fontWeight: "bold",
    color: "#1f2937", // Dark text
    marginBottom: "0.5rem",
  };

  const sectionSubheaderStyle = {
    fontSize: "1.125rem",
    color: "#6b7280", // Gray text
    marginBottom: "3rem",
  };

  const gridContainerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)", // 3 columns for desktop
    gap: "2rem", // Space between cards
    maxWidth: "1200px", // Limit the width of the grid
    margin: "0 auto", // Center the grid
    // For smaller screens, you'd add media queries here for 1 or 2 columns
  };

  const cardStyle = {
    backgroundColor: "#ffffff",
    border: "1px solid #f3f4f6", // Light border
    borderRadius: "0.5rem",
    padding: "2rem",
    textAlign: "left",
    boxShadow:
      "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
  };

  const iconContainerStyle = {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#fffbeb", // Very light amber/yellow background
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "1rem",
    // Adding a subtle border for definition
    border: "1px solid #fef3c7", // Lightest amber border
  };

  // Unicode characters are used as placeholders for the icons
  const iconStyle = {
    fontSize: "1.25rem",
    color: "#f59e0b", // Amber color for the icon
  };

  const cardTitleStyle = {
    fontSize: "1.25rem",
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: "0.5rem",
  };

  const cardDescriptionStyle = {
    fontSize: "1rem",
    color: "#4b5563", // Darker gray for description
    lineHeight: "1.5",
  };

  const features = [
    {
      icon: "🛡️", // Shield/Trust icon placeholder
      title: "Legacy of Trust",
      description:
        "Invest with confidence, backed by Aishwarya Gold Palace's decades of experience and commitment to quality.",
    },
    {
      icon: "💰", // Savings/Wallet icon placeholder
      title: "Flexible Savings",
      description:
        "Start your gold investment journey with easy monthly savings plans or simple one-time purchases.",
    },
    {
      icon: "📱", // Mobile/Digital icon placeholder
      title: "Fully Digital Experience",
      description:
        "Manage your portfolio, track live gold prices, and invest anytime, anywhere, right from your mobile device.",
    },
    {
      icon: "🏠", // Home/Phygital icon placeholder
      title: "Seamless 'Phygital' Redemption",
      description:
        "Our core differentiator. Effortlessly convert your digital gold savings into stunning physical jewellery at any of our stores.",
    },
    {
      icon: "⚡", // Quick/Security icon placeholder
      title: "Quick & Secure",
      description:
        "Experience swift KYC verification, robust security, and a user-friendly platform designed for peace of mind.",
    },
    {
      icon: "💎", // Diamond/Brand icon placeholder
      title: "Brand Modernization",
      description:
        "Join a forward-thinking brand that embraces digital innovation to make gold investment accessible for everyone.",
    },
  ];

  return (
    <>
      <Navbar />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        {/* Navbar stays on top */}

        {/* Hero Content (existing) */}
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            padding: "4rem 2rem", // Increased padding for better spacing
            backgroundColor: "#f9fafb", // light gray background
          }}
        >
          <div style={{ maxWidth: "1800px" }}>
            <h1
              style={{
                fontSize: "2.5rem",
                fontWeight: "bold",
                color: "#1f2937",
                marginBottom: "1rem",
              }}
            >
              The Future of Gold Investment is Digital.
            </h1>

            <p
              style={{
                fontSize: "1.125rem",
                color: "#374151",
                marginBottom: "2rem",
                lineHeight: "1.6",
              }}
            >
              Seamlessly invest in digital gold through flexible savings plans,
              backed by the decades-long legacy of trust from Aishwarya Gold
              Palace.
            </p>

            {/* Buttons */}
            <div
              style={{ display: "flex", justifyContent: "center", gap: "1rem" }}
            >
              <button
                style={{
                  backgroundColor: "#f59e0b", // amber-500
                  color: "white",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "0.5rem",
                  fontWeight: "600",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
                  transition: "background-color 0.3s",
                }}
              >
                Start Your Savings Plan
              </button>
              <button
                style={{
                  backgroundColor: "white",
                  color: "#f59e0b",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "0.5rem",
                  fontWeight: "600",
                  border: "1px solid #f59e0b",
                  cursor: "pointer",
                  boxShadow: "0px 2px 6px rgba(0,0,0,0.05)",
                  transition: "background-color 0.3s, color 0.3s",
                }}
              >
                Learn More
              </button>
            </div>
          </div>
        </div>

        {/* --- UI from the Image (New Section) --- */}
        <div style={featureSectionStyle}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <h2 style={sectionHeaderStyle}>
              A Modern Approach to a Timeless Asset
            </h2>
            <p style={sectionSubheaderStyle}>
              We bridge the gap between traditional trust and modern
              convenience.
            </p>

            <div style={gridContainerStyle}>
              {features.map((feature, index) => (
                <div key={index} style={cardStyle}>
                  <div style={iconContainerStyle}>
                    <span style={iconStyle}>{feature.icon}</span>
                  </div>
                  <h3 style={cardTitleStyle}>{feature.title}</h3>
                  <p style={cardDescriptionStyle}>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* --- End of UI from the Image (New Section) --- */}

        {/* Footer sticks to bottom (but is now outside the flex container to ensure it always renders last) */}
      </div>
      <Footer />
    </>
  );
};

export default Dashboard;
