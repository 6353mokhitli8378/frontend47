"use client";
import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, BookOpen, Users, UserCheck, BarChart3, Shield } from "lucide-react";
import "./LandingPage.css";

function LandingPage() {
  const userRoles = [
    {
      title: "Students",
      description: "Submit assignments, track progress, and access course materials",
      icon: GraduationCap,
      path: "/login",
      color: "role-icon-blue"
    },
    {
      title: "Lecturers",
      description: "Grade assignments, manage courses, and communicate with students",
      icon: BookOpen,
      path: "/login",
      color: "role-icon-green"
    },
    {
      title: "Principal Lecturers",
      description: "Oversee course quality, review lecturer performance, and curriculum planning",
      icon: UserCheck,
      path: "/login",
      color: "role-icon-purple"
    },
    {
      title: "Program Management",
      description: "Monitor program performance, generate reports, and strategic planning",
      icon: BarChart3,
      path: "/login",
      color: "role-icon-orange"
    }
  ];

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="landing-header">
        <div className="header-container">
          <div className="header-logo">
            <Shield className="header-logo-icon" />
            <h1 className="header-logo-text">LUCT Reporting System</h1>
          </div>
          <div className="header-nav">
            <Link to="/login" className="header-nav-link">
              Login
            </Link>
            <Link to="/register" className="header-nav-link">
              Register
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to Limkokwing University Reporting System
          </h1>
          <p className="hero-description">
            A comprehensive platform for students, lecturers, and administrators to manage academic activities and reporting
          </p>
          <div className="hero-buttons">
            <Link 
              to="/login" 
              className="hero-button hero-button-primary"
            >
              Login to Your Account
            </Link>
            <Link 
              to="/register" 
              className="hero-button hero-button-secondary"
            >
              Create New Account
            </Link>
          </div>
        </div>
      </section>

      {/* Role Selection Section */}
      <section className="roles-section">
        <h2 className="roles-title">Select Your Role</h2>
        
        <div className="roles-grid">
          {userRoles.map((role, index) => {
            const IconComponent = role.icon;
            return (
              <div key={index} className="role-card">
                <div className={`role-icon ${role.color}`}>
                  <IconComponent className="role-card-icon" />
                </div>
                <h3 className="role-card-title">{role.title}</h3>
                <p className="role-card-description">{role.description}</p>
                <Link 
                  to={role.path} 
                  className="role-link"
                >
                  Access Portal <span className="role-link-arrow">→</span>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <h2 className="features-title">System Features</h2>
          
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon feature-icon-blue">
                <Users className="feature-svg" />
              </div>
              <h3 className="feature-title">User Management</h3>
              <p className="feature-description">
                Easily manage user accounts with role-based access control
              </p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon feature-icon-green">
                <BookOpen className="feature-svg" />
              </div>
              <h3 className="feature-title">Academic Reporting</h3>
              <p className="feature-description">
                Generate detailed reports on academic performance and progress
              </p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon feature-icon-purple">
                <BarChart3 className="feature-svg" />
              </div>
              <h3 className="feature-title">Analytics Dashboard</h3>
              <p className="feature-description">
                Gain insights with comprehensive data visualization tools
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-container">
          <p className="footer-text">
            &copy; {new Date().getFullYear()} Limkokwing University of Creative Technology. All rights reserved.
          </p>
          <p className="footer-subtext">Secure academic reporting system</p>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;