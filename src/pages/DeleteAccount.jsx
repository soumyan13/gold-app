import React, { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate, Link } from "react-router-dom";
import { FaGem } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const GOLD = "#bfa23d";
const RED_DELETE = "#d33";

const DeleteAccount = () => {
  const navigate = useNavigate();
  // State to hold the mobile number input
  const [mobileNumber, setMobileNumber] = useState("");

  const handleDelete = () => {
    // 1. Basic Validation: Check if the mobile number is entered
    if (!mobileNumber.trim()) {
      Swal.fire({
        icon: "error",
        title: "Missing Information",
        text: "Please enter your mobile number to confirm the deletion request.",
        confirmButtonColor: GOLD, // Use the GOLD color for confirmation button
      });
      return;
    }

    // Optional: Add more robust validation (e.g., regex for number format) here if needed.

    // 2. Confirmation Dialog
    Swal.fire({
      title: "Confirm Account Deletion",
      text:
        "You are about to delete the account linked to " +
        mobileNumber +
        ". This action is irreversible!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: RED_DELETE,
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Delete My Account!",
    }).then((result) => {
      if (result.isConfirmed) {
        // 3. Successful Deletion Simulation
        // Call API to delete account here (e.g., axios.post('/api/delete-account', { mobileNumber }))

        Swal.fire(
          "Request Submitted!",
          "Your account deletion request has been successfully submitted. We will process it shortly.",
          "success"
        ).then(() => {
          // Navigate to home after successful submission
          navigate("/");
        });
      }
    });
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "#f8f8f8",
      }}
    >
      <Navbar />

      {/* Main Content Area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "400px",
            backgroundColor: "#fff",
            borderRadius: "12px",
            padding: "2rem",
            boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Centered Icon */}
          <FaGem size={50} color={GOLD} style={{ marginBottom: "1.5rem" }} />

          {/* Heading */}
          <h2
            style={{
              fontSize: "1.5rem",
              fontWeight: "bold",
              marginBottom: "1rem",
            }}
          >
            Delete Your Account
          </h2>

          {/* Description */}
          <p
            style={{
              color: "#555",
              fontSize: "0.95rem",
              marginBottom: "1.5rem", // Adjusted margin
              lineHeight: "1.5",
            }}
          >
            Enter your mobile number to request account deletion. **This action
            is irreversible.**
          </p>

          {/* Mobile Number Input Field */}
          <input
            type="tel" // Use type="tel" for mobile numbers
            placeholder="Enter your mobile number"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            style={{
              width: "100%",
              padding: "0.8rem",
              marginBottom: "1.5rem", // Adjusted margin
              border: "1px solid #ccc",
              borderRadius: "6px",
              fontSize: "1rem",
              textAlign: "center",
            }}
          />

          {/* Submit Button */}
          <button
            onClick={handleDelete}
            style={{
              width: "100%",
              padding: "0.7rem",
              backgroundColor: RED_DELETE,
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "1rem",
              transition: "background-color 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#b22222")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = RED_DELETE)}
          >
            Submit Request
          </button>

          {/* Back Link */}
          <div style={{ marginTop: "1rem" }}>
            <Link
              to="/"
              style={{
                color: "#555",
                textDecoration: "none",
                fontSize: "0.95rem",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.color = GOLD)}
              onMouseLeave={(e) => (e.target.style.color = "#555")}
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DeleteAccount;
