import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const GOLD = "#bfa23d"; // Using the gold color defined in the text
const BLACK = "#000";
const WHITE = "#fff";

const PrivacyPolicy = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: WHITE,
        color: BLACK,
        // Ensure container spans full width
        width: "100%",
      }}
    >
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <div
        style={{
          flex: 1,
          // Use flexible padding: smaller on sides for mobile, larger overall
          padding: "30px 15px",
          maxWidth: "1000px", // Increased max-width for better desktop readability
          width: "100%", // Ensures it takes full width up to max-width
          margin: "0 auto",
          boxSizing: "border-box", // Include padding in the element's total width and height
          lineHeight: "1.6", // Improved readability for body text
        }}
      >
        {/* Main Title - Responsive Font Size */}
        <h1
          style={{
            color: GOLD,
            marginBottom: "1rem",
            // Responsive font size: min(viewport units, max size)
            fontSize: "min(7.5vw, 36px)",
            textAlign: "center", // Center the main title
            paddingBottom: "10px",
            borderBottom: `2px solid ${GOLD}`,
          }}
        >
          Privacy Policy – Aishwarya Gold Digital Platform (Demo Version)
        </h1>

        <p
          style={{
            fontSize: "min(3.5vw, 18px)", // Slightly larger date text
            textAlign: "center",
            marginBottom: "30px",
          }}
        ></p>

        {/* Section Headings - Responsive Font Size */}
        <h2
          style={{
            color: GOLD,
            marginTop: "30px",
            marginBottom: "10px",
            fontSize: "min(6vw, 24px)", // Responsive size for headers
            borderBottom: "1px solid #eee", // Subtle divider
            paddingBottom: "5px",
          }}
        >
          1. Demo Version Disclaimer
        </h2>

        {/* List Styles - Use disc for clear structure */}
        <ul
          style={{
            paddingLeft: "25px",
            marginBottom: "20px",
            listStyleType: "disc",
            fontSize: "16px",
          }}
        >
          <li style={{ marginBottom: "5px" }}>
            This version of the App is provided solely for demonstration and
            testing purposes.
          </li>
          <li style={{ marginBottom: "5px" }}>
            No real transactions, payments, or investments are processed.
          </li>
          <li style={{ marginBottom: "5px" }}>
            Any features that simulate payments, savings plans, or redemptions
            are mock implementations.
          </li>
        </ul>

        <h2
          style={{
            color: GOLD,
            marginTop: "30px",
            marginBottom: "10px",
            fontSize: "min(6vw, 24px)",
            borderBottom: "1px solid #eee",
            paddingBottom: "5px",
          }}
        >
          2. Information We Collect
        </h2>
        <p style={{ marginBottom: "10px", fontSize: "16px" }}>
          In this demo version, the App may request you to provide limited
          information such as:
        </p>
        <ul
          style={{
            paddingLeft: "25px",
            marginBottom: "20px",
            listStyleType: "disc",
            fontSize: "16px",
          }}
        >
          <li style={{ marginBottom: "5px" }}>
            Name, mobile number, or email (for testing account setup).
          </li>
          <li style={{ marginBottom: "5px" }}>
            KYC details or payment inputs (simulated only, not stored).
          </li>
        </ul>
        <p
          style={{
            marginBottom: "20px",
            fontWeight: "bold",
            color: GOLD,
            fontSize: "16px",
          }}
        >
          ➡ Please note: No real financial or personal information is collected,
          verified, or stored in this demo version.
        </p>

        <h2
          style={{
            color: GOLD,
            marginTop: "30px",
            marginBottom: "10px",
            fontSize: "min(6vw, 24px)",
            borderBottom: "1px solid #eee",
            paddingBottom: "5px",
          }}
        >
          3. How Information Is Used
        </h2>
        <ul
          style={{
            paddingLeft: "25px",
            marginBottom: "20px",
            listStyleType: "disc",
            fontSize: "16px",
          }}
        >
          <li style={{ marginBottom: "5px" }}>
            Any data entered is used only for testing user experience and app
            functionality.
          </li>
          <li style={{ marginBottom: "5px" }}>
            Data is not processed, transmitted to third parties, or used for
            marketing purposes.
          </li>
          <li style={{ marginBottom: "5px" }}>
            Test data may be reset or deleted at any time without notice.
          </li>
        </ul>

        <h2
          style={{
            color: GOLD,
            marginTop: "30px",
            marginBottom: "10px",
            fontSize: "min(6vw, 24px)",
            borderBottom: "1px solid #eee",
            paddingBottom: "5px",
          }}
        >
          4. Data Security
        </h2>
        <p style={{ marginBottom: "20px", fontSize: "16px" }}>
          Since this is a demo build, no sensitive financial or personal data is
          stored. In the final release, the App will include industry-standard
          security features such as encryption, secure OTP authentication, and
          safe payment gateway integrations.
        </p>

        <h2
          style={{
            color: GOLD,
            marginTop: "30px",
            marginBottom: "10px",
            fontSize: "min(6vw, 24px)",
            borderBottom: "1px solid #eee",
            paddingBottom: "5px",
          }}
        >
          5. No Sharing of Information
        </h2>
        <p style={{ marginBottom: "20px", fontSize: "16px" }}>
          We do not share, sell, or disclose any demo user data with third
          parties. Any information you enter is treated as test input only.
        </p>

        <h2
          style={{
            color: GOLD,
            marginTop: "30px",
            marginBottom: "10px",
            fontSize: "min(6vw, 24px)",
            borderBottom: "1px solid #eee",
            paddingBottom: "5px",
          }}
        >
          6. Future Updates
        </h2>
        <p style={{ marginBottom: "20px", fontSize: "16px" }}>
          This Privacy Policy applies to the demo version only. The official
          release will include a detailed Privacy Policy covering real
          transactions, data processing, and user rights. Aishwarya Gold Palace
          reserves the right to update this policy as features evolve.
        </p>

        <h2
          style={{
            color: GOLD,
            marginTop: "30px",
            marginBottom: "10px",
            fontSize: "min(6vw, 24px)",
            borderBottom: "1px solid #eee",
            paddingBottom: "5px",
          }}
        >
          7. Your Consent
        </h2>
        <ul
          style={{
            paddingLeft: "25px",
            marginBottom: "20px",
            listStyleType: "disc",
            fontSize: "16px",
          }}
        >
          <li style={{ marginBottom: "5px" }}>
            The App is not collecting or processing real personal/financial
            data.
          </li>
          <li style={{ marginBottom: "5px" }}>
            Any actions within the App are simulations only.
          </li>
        </ul>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
