import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    name: "",
    role: "Student",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // Clear error when user starts typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      await axios.post("https://luct-backend-1-3o8u.onrender.com/api/register", formData);
      alert("Registration successful! You can now login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}>
          <h2 style={titleStyle}>Create Account</h2>
          <p style={subtitleStyle}>Join CampusConnect today</p>
        </div>

        {error && (
          <div style={errorStyle}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={formStyle}>
          <div style={inputGroupStyle}>
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
              style={inputStyle}
              disabled={loading}
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
              disabled={loading}
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Username</label>
            <input
              type="text"
              name="username"
              placeholder="Choose a username"
              value={formData.username}
              onChange={handleChange}
              required
              style={inputStyle}
              disabled={loading}
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
              style={inputStyle}
              disabled={loading}
            />
          </div>

          <div style={inputGroupStyle}>
            <label style={labelStyle}>Role</label>
            <select 
              name="role" 
              value={formData.role} 
              onChange={handleChange}
              style={selectStyle}
              disabled={loading}
            >
              <option value="Student">Student</option>
              <option value="Lecturer">Lecturer</option>
              <option value="PRL">Principal Lecturer</option>
              <option value="PL">Program Leader</option>
            </select>
          </div>

          <button 
            type="submit" 
            style={loading ? { ...buttonStyle, ...buttonDisabledStyle } : buttonStyle}
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div style={footerStyle}>
          <p style={textStyle}>
            Already have an account?{" "}
            <Link to="/login" style={linkStyle}>
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

// Styles for Register
const containerStyle = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#f5f5f5",
  padding: "2rem",
};

const cardStyle = {
  backgroundColor: "white",
  padding: "3rem",
  borderRadius: "12px",
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
  width: "100%",
  maxWidth: "450px",
  border: "1px solid #e1e5e9",
};

const headerStyle = {
  textAlign: "center",
  marginBottom: "2rem",
};

const titleStyle = {
  fontSize: "2rem",
  fontWeight: "700",
  color: "#2c3e50",
  margin: "0 0 0.5rem 0",
};

const subtitleStyle = {
  fontSize: "1rem",
  color: "#7f8c8d",
  margin: "0",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "1.5rem",
};

const inputGroupStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
};

const labelStyle = {
  fontSize: "0.9rem",
  fontWeight: "600",
  color: "#2c3e50",
  marginBottom: "0.25rem",
};

const inputStyle = {
  padding: "0.75rem 1rem",
  border: "2px solid #e1e5e9",
  borderRadius: "8px",
  fontSize: "1rem",
  transition: "all 0.3s ease",
  outline: "none",
  fontFamily: "inherit",
  ":focus": {
    borderColor: "#3498db",
    boxShadow: "0 0 0 3px rgba(52, 152, 219, 0.1)",
  }
};

// Apply focus styles properly
const inputWithFocus = {
  ...inputStyle,
};

const selectStyle = {
  ...inputStyle,
  cursor: "pointer",
  appearance: "none",
  backgroundImage: `url("data:image/svg+xml;charset=US-ASCII,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 5'><path fill='%23333' d='M2 0L0 2h4zm0 5L0 3h4z'/></svg>")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 0.7rem top 50%",
  backgroundSize: "0.65rem auto",
};

const buttonStyle = {
  padding: "0.75rem 1.5rem",
  backgroundColor: "#27ae60",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "1rem",
  fontWeight: "600",
  cursor: "pointer",
  transition: "all 0.3s ease",
  marginTop: "1rem",
  fontFamily: "inherit",
  ":hover": {
    backgroundColor: "#219a52",
    transform: "translateY(-1px)",
  }
};

const buttonDisabledStyle = {
  backgroundColor: "#bdc3c7",
  cursor: "not-allowed",
  ":hover": {
    backgroundColor: "#bdc3c7",
    transform: "none",
  }
};

const errorStyle = {
  backgroundColor: "#fee",
  color: "#e74c3c",
  padding: "0.75rem 1rem",
  borderRadius: "8px",
  border: "1px solid #fadbd8",
  fontSize: "0.9rem",
  marginBottom: "1rem",
};

const footerStyle = {
  textAlign: "center",
  marginTop: "2rem",
  paddingTop: "1.5rem",
  borderTop: "1px solid #e1e5e9",
};

const textStyle = {
  color: "#7f8c8d",
  margin: "0",
  fontSize: "0.9rem",
};

const linkStyle = {
  color: "#3498db",
  textDecoration: "none",
  fontWeight: "600",
  ":hover": {
    textDecoration: "underline",
  }
};

export default Register;
