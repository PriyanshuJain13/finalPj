import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ArtistProfile from "./pages/ArtistProfile";
import UploadArtwork from "./pages/UploadArtwork";
import SearchArtwork from "./pages/SearchArtwork";
import ArtworkDetails from "./pages/ArtworkDetails";
import ArtistProfileView from "./pages/ArtistProfileView";
import Inventory from "./pages/Inventory";
import Community from "./pages/Community";
import "./styles/global.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    if (token && user) {
      setIsAuthenticated(true);
      const userData = JSON.parse(user);
      setUserRole(userData.role);
    }
  }, []);

  const handleLogin = (token: string, user: any) => {
    setIsAuthenticated(true);
    setUserRole(user.role);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setUserRole(null);
  };

  return (
    <Router>
      <div
        style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        <Navbar
          isAuthenticated={isAuthenticated}
          userRole={userRole}
          onLogout={handleLogout}
        />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route
              path="/artist-profile"
              element={<ArtistProfile onLogin={handleLogin} />}
            />
            <Route path="/search" element={<SearchArtwork />} />
            <Route path="/artwork/:id" element={<ArtworkDetails />} />
            <Route
              path="/upload-artwork"
              element={
                <ProtectedRoute
                  isAuthenticated={isAuthenticated}
                  requiredRole="artist"
                  userRole={userRole}
                >
                  <UploadArtwork />
                </ProtectedRoute>
              }
            />
            <Route
              path="/inventory"
              element={
                <ProtectedRoute
                  isAuthenticated={isAuthenticated}
                  requiredRole="artist"
                  userRole={userRole}
                >
                  <Inventory />
                </ProtectedRoute>
              }
            />
            <Route
              path="/community"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Community />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-profile"
              element={
                <ProtectedRoute
                  isAuthenticated={isAuthenticated}
                  requiredRole="artist"
                  userRole={userRole}
                >
                  <ArtistProfileView />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
