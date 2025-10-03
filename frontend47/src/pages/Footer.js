import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={footerStyles}>
      <div style={footerContainerStyles}>
        {/* Company Info */}
        <div style={sectionStyles}>
          <h3 style={headingStyles}>CampusConnect</h3>
          <p style={textStyles}>
            Connecting students, lecturers, and administrators for a seamless campus experience.
          </p>
        </div>

        {/* Quick Links */}
        <div style={sectionStyles}>
          <h4 style={headingStyles}>Quick Links</h4>
          <ul style={listStyles}>
            <li>
              <Link to="/" style={footerLinkStyles}>Home</Link>
            </li>
            <li>
              <Link to="/login" style={footerLinkStyles}>Login</Link>
            </li>
            <li>
              <Link to="/register" style={footerLinkStyles}>Sign Up</Link>
            </li>
          </ul>
        </div>

        {/* User Roles */}
        <div style={sectionStyles}>
          <h4 style={headingStyles}>For</h4>
          <ul style={listStyles}>
            <li style={textStyles}>Students</li>
            <li style={textStyles}>Lecturers</li>
            <li style={textStyles}>PRL</li>
            <li style={textStyles}>PL</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div style={sectionStyles}>
          <h4 style={headingStyles}>Contact</h4>
          <ul style={listStyles}>
            <li style={textStyles}>Email: info@campusconnect.edu</li>
            <li style={textStyles}>Phone: (555) 123-4567</li>
            <li style={textStyles}>Campus: University Main Building</li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div style={copyrightStyles}>
        <p style={copyrightTextStyles}>
          &copy; {new Date().getFullYear()} CampusConnect. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// Styles
const footerStyles = {
  backgroundColor: "#34495e",
  color: "white",
  marginTop: "auto",
};

const footerContainerStyles = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "3rem 2rem 2rem",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "2rem",
};

const sectionStyles = {
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
};

const headingStyles = {
  color: "#3498db",
  margin: "0 0 1rem 0",
  fontSize: "1.1rem",
};

const textStyles = {
  margin: "0",
  color: "#bdc3c7",
  fontSize: "0.9rem",
};

const listStyles = {
  listStyle: "none",
  padding: "0",
  margin: "0",
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
};

const footerLinkStyles = {
  color: "#bdc3c7",
  textDecoration: "none",
  fontSize: "0.9rem",
  transition: "color 0.3s",
};

const copyrightStyles = {
  borderTop: "1px solid #2c3e50",
  padding: "1.5rem 2rem",
  textAlign: "center",
};

const copyrightTextStyles = {
  margin: "0",
  color: "#95a5a6",
  fontSize: "0.8rem",
};

export default Footer;