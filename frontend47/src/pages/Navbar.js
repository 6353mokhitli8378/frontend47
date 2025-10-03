import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Safe logout handler
  const handleLogout = () => {
    try {
      logout();
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      // Still navigate to home even if logout fails
      navigate("/", { replace: true });
    }
  };

  // Safe user role display
  const getUserRoleDisplay = () => {
    if (!user || !user.role) return "User";
    return user.role;
  };

  // Check if current path is active
  const isActivePath = (path) => {
    return location.pathname === path;
  };

  return (
    <nav style={navbarStyles}>
      <div style={navContainerStyles}>
        {/* Logo/Brand - Now acts as home link */}
        <Link to="/" style={logoStyles}>
          CampusConnect
        </Link>

        {/* Navigation Links */}
        <div style={navLinksStyles}>
          {/* Show different links based on authentication status */}
          {user ? (
            <>
              {/* Show user role and logout */}
              <span style={userInfoStyles}>
                Welcome, {getUserRoleDisplay()}
              </span>
              <button 
                onClick={handleLogout} 
                style={logoutButtonStyles}
                type="button"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Show login and register links */}
              <Link 
                to="/login" 
                style={getLinkStyles(isActivePath("/login"))}
              >
                Login
              </Link>
              <Link 
                to="/register" 
                style={getRegisterLinkStyles(isActivePath("/register"))}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

// Helper functions to compute styles (avoids style object merging issues)
const getLinkStyles = (isActive) => ({
  color: "white",
  textDecoration: "none",
  padding: "0.5rem 1rem",
  borderRadius: "4px",
  transition: "all 0.3s ease",
  // Use individual border properties instead of shorthand
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "transparent",
  ...(isActive && {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderColor: "#3498db"
  })
});

const getRegisterLinkStyles = (isActive) => ({
  color: "white",
  textDecoration: "none",
  padding: "0.5rem 1rem",
  borderRadius: "4px",
  transition: "all 0.3s ease",
  // Use individual border properties
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "#3498db",
  backgroundColor: "#3498db",
  fontWeight: "500",
  ...(isActive && {
    backgroundColor: "#2980b9",
    borderColor: "#2980b9"
  })
});

// Styles
const navbarStyles = {
  backgroundColor: "#2c3e50",
  padding: "1rem 0",
  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  position: "sticky",
  top: 0,
  zIndex: 1000,
};

const navContainerStyles = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 2rem",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
};

const logoStyles = {
  color: "white",
  fontSize: "1.5rem",
  fontWeight: "bold",
  textDecoration: "none",
  marginRight: "2rem",
};

const navLinksStyles = {
  display: "flex",
  alignItems: "center",
  gap: "1.5rem",
  flexWrap: "wrap",
};

const logoutButtonStyles = {
  color: "white",
  textDecoration: "none",
  padding: "0.5rem 1rem",
  borderRadius: "4px",
  transition: "all 0.3s ease",
  // Use individual border properties
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "#e74c3c",
  backgroundColor: "#e74c3c",
  cursor: "pointer",
  fontWeight: "500",
  fontFamily: "inherit",
  fontSize: "inherit",
};

const userInfoStyles = {
  color: "#ecf0f1",
  fontSize: "0.9rem",
  padding: "0.5rem",
  backgroundColor: "rgba(255,255,255,0.1)",
  borderRadius: "4px",
};

// Error Boundary for Navbar (optional extra safety)
class NavbarErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Navbar Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // Fallback UI if navbar fails completely
      return (
        <nav style={navbarStyles}>
          <div style={navContainerStyles}>
            <Link to="/" style={logoStyles}>
              CampusConnect
            </Link>
            <div style={navLinksStyles}>
              <Link to="/login" style={getLinkStyles(false)}>Login</Link>
            </div>
          </div>
        </nav>
      );
    }

    return this.props.children;
  }
}

// Export with error boundary
export default function SafeNavbar() {
  return (
    <NavbarErrorBoundary>
      <Navbar />
    </NavbarErrorBoundary>
  );
}