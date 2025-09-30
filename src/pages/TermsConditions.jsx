import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const GOLD = "#bfa23d"; // Primary Accent Color
const BLACK = "#000";
const WHITE = "#fff";

const TermsConditions = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: WHITE,
        color: BLACK,
        width: "100%",
      }}
    >
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <div
        style={{
          flex: 1,
          // Flexible padding: smaller on sides for mobile, sufficient vertical space
          padding: "30px 15px",
          maxWidth: "1000px", // Increased max-width for better desktop readability
          width: "100%", // Ensures it takes full width up to max-width
          margin: "0 auto",
          boxSizing: "border-box", // Essential for mobile to prevent horizontal overflow
          lineHeight: "1.6", // Improved readability for body text
        }}
      >
        {/* Main Title - Responsive Font Size */}
        <h1
          style={{
            color: GOLD,
            marginBottom: "1.5rem",
            // Responsive font size: min(viewport units, max size)
            fontSize: "min(7.5vw, 36px)",
            textAlign: "center", // Center the main title
            paddingBottom: "10px",
            borderBottom: `2px solid ${GOLD}`,
          }}
        >
          Terms & Conditions – Aishwarya Gold Company Digital Platform (Demo
          Version)
        </h1>

        {/* Introductory Paragraph */}
        <p style={{ marginBottom: "25px", fontSize: "16px" }}>
          Welcome to the Aishwarya Gold Company Digital Platform. Please read
          these Terms & Conditions carefully before using this demo version. By
          accessing or using this platform, you acknowledge and agree to the
          following:
        </p>

        {/* Section Headings and Content */}
        {/* H2 Style: Responsive size, gold color, and separation */}
        
        {/* Section 1 */}
        <h2
          style={{
            color: GOLD,
            marginTop: "30px",
            marginBottom: "10px",
            fontSize: "min(6vw, 24px)", // Responsive size for headers
            borderBottom: "1px solid #eee",
            paddingBottom: "5px",
          }}
        >
          1. Demo Purpose Only
        </h2>
        <ul style={{ paddingLeft: "25px", marginBottom: "20px", listStyleType: "disc", fontSize: "16px" }}>
          <li style={{ marginBottom: "5px" }}>
            This platform is a demonstration build provided for testing and
            preview purposes only.
          </li>
          <li style={{ marginBottom: "5px" }}>
            All investment flows, transactions, and features are simulations and
            do not represent real financial activity.
          </li>
          <li style={{ marginBottom: "5px" }}>
            No actual purchase, sale, or ownership of gold will take place
            within this demo version.
          </li>
        </ul>

        {/* Section 2 */}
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
          2. No Real Transactions
        </h2>
        <ul style={{ paddingLeft: "25px", marginBottom: "20px", listStyleType: "disc", fontSize: "16px" }}>
          <li style={{ marginBottom: "5px" }}>
            Any “payments,” “savings plans,” or “redemptions” shown in this
            version are mock features.
          </li>
          <li style={{ marginBottom: "5px" }}>
            Users should not interpret the demo as a live trading or investment
            tool.
          </li>
          <li style={{ marginBottom: "5px" }}>
            This build is not linked to any financial institution, bank account,
            or payment gateway.
          </li>
        </ul>

        {/* Section 3 */}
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
          3. No Financial Liability
        </h2>
        <ul style={{ paddingLeft: "25px", marginBottom: "20px", listStyleType: "disc", fontSize: "16px" }}>
          <li style={{ marginBottom: "5px" }}>
            Aishwarya Gold Company shall not be held responsible for any
            financial loss or misinterpretation based on this demo.
          </li>
          <li style={{ marginBottom: "5px" }}>Investment decisions influenced by the mock data presented.</li>
          <li style={{ marginBottom: "5px" }}>Assumptions made regarding pricing, offers, or returns.</li>
          <li style={{ marginBottom: "5px" }}>
            This version is strictly for evaluation and carries no guarantees or
            warranties.
          </li>
        </ul>

        {/* Section 4 */}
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
          4. Data Usage & Privacy
        </h2>
        <ul style={{ paddingLeft: "25px", marginBottom: "20px", listStyleType: "disc", fontSize: "16px" }}>
          <li style={{ marginBottom: "5px" }}>
            This demo does not collect, process, or store any real personal or
            financial information.
          </li>
          <li style={{ marginBottom: "5px" }}>
            Any data entered (such as name, email, or mobile number) is treated
            as test data and will not be used for commercial purposes.
          </li>
          <li style={{ marginBottom: "5px" }}>
            Users are advised not to enter sensitive or confidential
            information.
          </li>
        </ul>

        {/* Section 5 */}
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
          5. Future Updates & Changes
        </h2>
        <ul style={{ paddingLeft: "25px", marginBottom: "20px", listStyleType: "disc", fontSize: "16px" }}>
          <li style={{ marginBottom: "5px" }}>
            The features, designs, and workflows shown here are subject to
            change in the final release.
          </li>
          <li style={{ marginBottom: "5px" }}>
            Aishwarya Gold Company reserves the right to modify or remove demo
            features without prior notice.
          </li>
          <li style={{ marginBottom: "5px" }}>
            Enhance or revise the platform’s design, functionality, or policies
            before the official launch.
          </li>
        </ul>

        {/* Section 6 */}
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
          6. Intellectual Property
        </h2>
        <ul style={{ paddingLeft: "25px", marginBottom: "20px", listStyleType: "disc", fontSize: "16px" }}>
          <li style={{ marginBottom: "5px" }}>
            All trademarks, logos, branding, and content displayed in this demo
            remain the exclusive property of Aishwarya Gold Company.
          </li>
          <li style={{ marginBottom: "5px" }}>
            Copying, redistributing, or using any part of this demo application
            without prior written consent is strictly prohibited.
          </li>
        </ul>

        {/* Section 7 */}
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
          7. Limitation of Use
        </h2>
        <ul style={{ paddingLeft: "25px", marginBottom: "20px", listStyleType: "disc", fontSize: "16px" }}>
          <li style={{ marginBottom: "5px" }}>
            This demo is intended only for internal evaluation, stakeholder
            review, and Play Store testing.
          </li>
          <li style={{ marginBottom: "5px" }}>
            It may not be redistributed, reverse-engineered, or used for
            purposes other than demonstration.
          </li>
        </ul>

        {/* Section 8 */}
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
          8. Acceptance of Terms
        </h2>
        <ul style={{ paddingLeft: "25px", marginBottom: "30px", listStyleType: "disc", fontSize: "16px" }}>
          <li style={{ marginBottom: "5px" }}>
            By accessing or using this demo version, you confirm that you
            understand that this is not a live trading/investment platform.
          </li>
          <li style={{ marginBottom: "5px" }}>
            Accept these Terms & Conditions as binding during your use of the
            demo build.
          </li>
        </ul>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default TermsConditions;