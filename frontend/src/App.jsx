import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Box, CircularProgress } from "@mui/material";
import { AuthProvider } from "./contexts/AuthContext";
import "./App.css";

// Import components
import Layout from "./components/common/Layout";

// Lazy load pages for better performance
const HomePage = lazy(() => import("./pages/HomePage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const FamilyTreePage = lazy(() => import("./pages/FamilyTreePage"));
const RelationshipsPage = lazy(() => import("./pages/RelationshipsPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

// Loading component for suspense fallback
const LoadingFallback = () => (
  <Box
    display="flex"
    justifyContent="center"
    alignItems="center"
    height="100vh"
  >
    <CircularProgress color="primary" />
  </Box>
);

// Protected route component
const ProtectedRoute = ({ children }) => {
  // Check if user is logged in from localStorage
  const isAuthenticated = localStorage.getItem("token");

  if (!isAuthenticated) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route
              path="profile/me"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="profile/:userId"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="tree/:userId"
              element={
                <ProtectedRoute>
                  <FamilyTreePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="relationships"
              element={
                <ProtectedRoute>
                  <RelationshipsPage />
                </ProtectedRoute>
              }
            />
            <Route path="404" element={<NotFoundPage />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

export default App;
