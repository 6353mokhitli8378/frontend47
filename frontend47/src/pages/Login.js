import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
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
      const res = await axios.post("https://luct-backend-1-0ph4.onrender.com/api/login", formData);
      login(res.data.token, res.data.user); // Assuming login in AuthContext can handle token and user; adjust if needed

      // redirect based on role
      const role = res.data.user.role;
      if (role === "Student") navigate("/student");
      else if (role === "Lecturer") navigate("/lecturer");
      else if (role === "PRL") navigate("/prl");
      else if (role === "PL") navigate("/pl");
    } catch (err) {
      setError(err.response?.data?.error || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}>
          <h2 style={titleStyle}>Welcome Back</h2>
          <p style={subtitleStyle}>Sign in to your account</p>
        </div>

        {error && (
          <div style={errorStyle}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={formStyle}>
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
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              style={inputStyle}
              disabled={loading}
            />
          </div>

          <button 
            type="submit" 
            style={loading ? { ...buttonStyle, ...buttonDisabledStyle } : buttonStyle}
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div style={footerStyle}>
          <p style={textStyle}>
            Don't have an account?{" "}
            <Link to="/register" style={linkStyle}>
              Create one here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

// Styles for Login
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
};

const inputFocusStyle = {
  borderColor: "#3498db",
  boxShadow: "0 0 0 3px rgba(52, 152, 219, 0.1)",
};

// Add focus effect
const inputWithFocus = {
  ...inputStyle,
  ":focus": inputFocusStyle,
};

const buttonStyle = {
  padding: "0.75rem 1.5rem",
  backgroundColor: "#3498db",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "1rem",
  fontWeight: "600",
  cursor: "pointer",
  transition: "all 0.3s ease",
  marginTop: "1rem",
};

const buttonDisabledStyle = {
  backgroundColor: "#bdc3c7",
  cursor: "not-allowed",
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
};

export default Login;
