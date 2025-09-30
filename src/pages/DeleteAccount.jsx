import React from 'react';
import Swal from 'sweetalert2';
import { useNavigate, Link } from 'react-router-dom';
import { FaGem } from 'react-icons/fa'; 
// Import Navbar and Footer (assuming they are defined in '../components/')
import Navbar from '../components/Navbar'; 
import Footer from '../components/Footer'; 

// Define colors for consistency
const GOLD = "#bfa23d"; 
const RED_DELETE = "#d33";

const DeleteAccount = () => {
  const navigate = useNavigate();

  const handleDelete = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: RED_DELETE,
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire(
          'Deleted!',
          'Your account has been deleted successfully.',
          'success'
        ).then(() => {
          navigate('/');
        });
        // Call API to delete account here
      }
    });
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh', // Ensures the whole page (Navbar to Footer) covers the viewport height
      backgroundColor: '#f8f8f8',
    }}>
      <Navbar />

      {/* Main Content Area: Centering the Delete Box */}
      <div style={{
        flex: 1, // Ensures this area takes up all available vertical space
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px 10px', // Responsive padding for mobile
        width: '100%',
        boxSizing: 'border-box',
      }}>
        <div style={{
          padding: 'min(5vw, 2rem)', // Responsive padding
          borderRadius: '10px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
          textAlign: 'center',
          // Responsive width: max 350px, but shrinks on small screens
          width: 'min(90%, 380px)', 
          backgroundColor: '#fff',
          boxSizing: 'border-box',
        }}>
          <FaGem size={'min(10vw, 40px)'} color={GOLD} style={{ marginBottom: '1rem' }} />
          
          {/* Responsive Heading */}
          <h2 style={{ 
            marginBottom: '1rem',
            fontSize: 'min(7vw, 24px)', // Responsive font size
          }}>
            Delete Your Account
          </h2>
          
          <p style={{ 
            marginBottom: '1.5rem', 
            fontSize: 'min(3.5vw, 15px)', // Responsive font size
            color: '#555' 
          }}>
            This action is irreversible. Click the button below to delete your account.
          </p>
          
          <button
            onClick={handleDelete}
            style={{
              width: '100%',
              padding: '0.6rem',
              backgroundColor: RED_DELETE,
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: 'background-color 0.3s',
            }}
            // Note: Cannot easily implement :hover with pure inline CSS in React
          >
            Delete Account
          </button>
          
          <div style={{ marginTop: '1rem' }}>
            <Link 
              to="/" 
              style={{ 
                textDecoration: 'none', 
                color: '#555', 
                fontSize: 'min(3.5vw, 15px)', // Responsive font size
                transition: 'color 0.3s',
              }}
              onMouseEnter={(e) => (e.target.style.color = GOLD)}
              onMouseLeave={(e) => (e.target.style.color = '#555')}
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