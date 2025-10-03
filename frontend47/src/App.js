import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import LecturerDashboard from "./pages/LecturerDashboard";
import PRLDashboard from "./pages/PRLDashboard";
import PLDashboard from "./pages/PLDashboard";
import LandingPage from "./pages/LandingPage";  
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Navbar from "./pages/Navbar";
import Footer from "./pages/Footer";

// Safe PrivateRoute component with error handling
function PrivateRoute({ children, role }) {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (role && user.role !== role) {
    switch (user.role) {
      case "Student":
        return <Navigate to="/student" replace />;
      case "Lecturer":
        return <Navigate to="/lecturer" replace />;
      case "PRL":
        return <Navigate to="/prl" replace />;
      case "PL":
        return <Navigate to="/pl" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }
  
  return children;
}

// Layout component ONLY for dashboard routes
function DashboardLayout({ children }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <main style={{ flex: 1, minHeight: "calc(100vh - 140px)" }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes - no layout */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected dashboard routes - WITH layout */}
          <Route
            path="/student/*"
            element={
              <PrivateRoute role="Student">
                <DashboardLayout>
                  <StudentDashboard />
                </DashboardLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/lecturer/*"
            element={
              <PrivateRoute role="Lecturer">
                <DashboardLayout>
                  <LecturerDashboard />
                </DashboardLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/prl/*"
            element={
              <PrivateRoute role="PRL">
                <DashboardLayout>
                  <PRLDashboard />
                </DashboardLayout>
              </PrivateRoute>
            }
          />
          <Route
            path="/pl/*"
            element={
              <PrivateRoute role="PL">
                <DashboardLayout>
                  <PLDashboard />
                </DashboardLayout>
              </PrivateRoute>
            }
          />

          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;