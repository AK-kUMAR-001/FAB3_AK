/**
 * App Component
 * Main application entry point with routing configuration
 * Includes all page routes and global providers
 */

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useEffect } from "react"; // Import useEffect
import { getCurrentUser, setCurrentUser } from "./services/localStorageService"; // Import localStorageService functions

// Page imports
import Landing from "./pages/Landing";
import Index from "./pages/Index";
import Customer from "./pages/Customer";
import QRGenerator from "./pages/QRGenerator";
import Download from "./pages/Download";

import Services from "./pages/Services";
import Booking from "./pages/Booking";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import HomeTest from "./pages/HomeTest";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import AnalyticsDashboard from "./pages/AnalyticsDashboard";
import NotFound from "./pages/NotFound";
import Reset from "./pages/Reset";

// Initialize React Query client for data fetching
const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    // Global role enforcement for owner
    const user = getCurrentUser();
    const admins = ["akshayprabhu19012005@gmail.com", "rathanadeepa@gmail.com"];
    if (user && admins.includes(user.email) && user.role !== "admin") {
      console.log("Enforcing admin role for owner session");
      user.role = "admin";
      setCurrentUser(user);
    }
  }, []);

  return (
    <LanguageProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {/* Toast notifications */}
          <Toaster />
          <Sonner />

          {/* Router configuration */}
          <BrowserRouter>
            <Routes>
              {/* Default route - show landing if not authenticated */}
              <Route path="/" element={<Landing />} />

              {/* Special Customer QR Entry */}
              <Route path="/customer" element={<Customer />} />

              {/* APK Download Landing */}
              <Route path="/download" element={<Download />} />

              {/* Reset route - clears storage */}
              <Route path="/reset" element={<Reset />} />

              {/* Landing and Auth pages - no authentication required */}
              <Route path="/landing" element={<Landing />} />
              <Route path="/auth" element={<Auth />} />

              {/* Protected Home route - all roles */}
              <Route
                path="/home"
                element={
                  <ProtectedRoute>
                    <Index />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/services"
                element={
                  <ProtectedRoute allowedRoles={["user", "admin"]}>
                    <Services />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/booking"
                element={
                  <ProtectedRoute allowedRoles={["user", "admin"]}>
                    <Booking />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/home-test"
                element={
                  <ProtectedRoute allowedRoles={["tester", "admin"]}>
                    <HomeTest />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["user", "admin"]}>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/contact"
                element={
                  <ProtectedRoute>
                    <Contact />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/analytics"
                element={
                  <ProtectedRoute allowedRoles={["analyst", "admin"]}>
                    <AnalyticsDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/qr"
                element={
                  <ProtectedRoute allowedRoles={["admin"]}>
                    <QRGenerator />
                  </ProtectedRoute>
                }
              />

              {/* Catch-all for 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </LanguageProvider>
  );
};

export default App;

