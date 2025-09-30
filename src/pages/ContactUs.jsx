import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
  FaStar,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const GOLD = "#D4AF37";

const ContactCard = ({ Icon, title, content, link }) => (
  <div
    style={{
      display: "flex",
      alignItems: "flex-start",
      marginBottom: "30px",
    }}
  >
    <div
      style={{
        paddingTop: "4px",
        marginRight: "15px",
        color: GOLD,
      }}
    >
      <Icon style={{ width: "24px", height: "24px" }} />
    </div>

    <div>
      <h3
        style={{
          fontSize: "18px",
          fontWeight: "600",
          color: "black",
          marginBottom: "4px",
        }}
      >
        {title}
      </h3>

      {link ? (
        <a
          href={link.startsWith("http") || link.startsWith("/") ? link : "#"}
          style={{
            color: "#333",
            textDecoration: "none",
            transition: "color 0.3s",
          }}
        >
          {content}
        </a>
      ) : (
        <p style={{ color: "#333", lineHeight: "1.4" }}>{content}</p>
      )}
    </div>
  </div>
);

const ContactUs = () => {
  // Define styles for the main content block that need to be adjusted for small screens
  const contentGridStyle = {
    display: "grid",
    // This allows columns to shrink below 300px or wrap entirely on very small screens.
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
    gap: "40px",
    // Remove individual column padding that was separating columns in the two-column view
    padding: "0", 
  };

  return (
    <>
      <Navbar />
      <div
        style={{
          backgroundColor: "white",
          // Use more flexible padding for vertical space
          padding: "50px 0 80px 0", 
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* === Background Curve Simulation (No changes needed) === */}
        <div
          style={{
            position: "absolute",
            top: "-150px",
            left: "-300px",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            backgroundColor: "rgba(0, 0, 0, 0.03)",
            zIndex: 0,
          }}
        ></div>

        <div
          style={{
            // Limit max-width and use flexible margin/padding for responsiveness
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 20px", 
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* === Header Section (Typography scaling is inherently limited by inline styles) === */}
          <div
            style={{
              textAlign: "center",
              marginBottom: "60px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                fontSize: "12px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                fontWeight: "500",
                color: GOLD,
                marginBottom: "8px",
              }}
            >
              <FaStar
                style={{ width: "14px", height: "14px", marginRight: "6px" }}
              />
              <span>Contact Us</span>
            </div>

            <h2
              style={{
                // Adjust font size to be slightly smaller for better fit on small screens
                fontSize: "min(10vw, 40px)", 
                fontWeight: "800",
                color: "black",
                marginBottom: "4px",
              }}
            >
              Get in touch with Aishwarya Gold Company
            </h2>
            <h3
              style={{
                fontSize: "min(7vw, 24px)",
                fontWeight: "700",
                color: "black",
                marginBottom: "20px",
              }}
            >
              <span style={{ color: GOLD }}>contact</span> information
            </h3>
            <p style={{ color: "#555" }}>
              We're always ready to help you. Let's talk with us.
            </p>
          </div>

          {/* Divider Line (No changes needed) */}
          <div
            style={{
              borderTop: "1px solid #eee",
              marginBottom: "50px",
              maxWidth: "800px",
              margin: "0 auto 50px auto",
            }}
          ></div>

          {/* === Contact Details Grid (Main Responsive Container) === */}
          <div
            style={contentGridStyle} // Apply the responsive grid style here
          >
            {/* The single wrapper div for the grid content */}
            <div style={{ display: 'contents' }}>
              
              {/* Left Column content */}
              <div> 
                <ContactCard
                  Icon={FaPhoneAlt}
                  title="Call us Anytime"
                  content="6363020165"
                  link="tel:6363020165"
                />
                <ContactCard
                  Icon={FaMapMarkerAlt}
                  title="Our Address"
                  content={
                    <>
                      24RIDES, 144 RV College Post NK FORM, <br />
                      Kengeri, Bangalore-59
                    </>
                  }
                />
              </div>

              {/* Right Column content */}
              <div>
                <ContactCard
                  Icon={FaEnvelope}
                  title="Send E-Mail"
                  content="oasis@24rides.in"
                  link="mailto:oasis@24rides.in"
                />
                <ContactCard
                  Icon={FaGlobe}
                  title="Social Links"
                  content={
                    <div
                      style={{ display: "flex", gap: "25px", color: "#333" }}
                    >
                      <a
                        href="#"
                        style={{
                          color: "inherit",
                          textDecoration: "none",
                          transition: "color 0.3s",
                        }}
                      >
                        Twitter/X
                      </a>
                      <a
                        href="#"
                        style={{
                          color: "inherit",
                          textDecoration: "none",
                          transition: "color 0.3s",
                        }}
                      >
                        Instagram
                      </a>
                    </div>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;