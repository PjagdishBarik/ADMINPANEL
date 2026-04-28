import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./component/Sidebar";
import Navbar from "./component/Navbar";
import PrivateRoute from "./component/PrivateRoute";
import { useAuth } from "./context/AuthContext"; // ✅ IMPORTANT

// Pages
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import EditJob from "./pages/EditJob";

import Applications from "./pages/Applications";
import ApplicationDetails from "./pages/ApplicationDetails";
import EditApplication from "./pages/EditApplication";

import CrimeReports from "./pages/CrimeReports";
import CrimeDetails from "./pages/CrimeDetails";
import EditCrime from "./pages/EditCrime";

import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setMobileMenuOpen(prev => !prev);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  // ✅ AUTH LOGIC
  const { user } = useAuth();
  const hideLayout = !user; // ❌ hide when not logged in

  return (
    <BrowserRouter>

      <div className="flex min-h-screen bg-gray-50 overflow-hidden">

        {/* Sidebar */}
        {!hideLayout && (
          <Sidebar
            mobileMenuOpen={mobileMenuOpen}
            closeMobileMenu={closeMobileMenu}
          />
        )}

        {/* Main */}
        <div className="flex-1 flex flex-col min-w-0">

          {/* Navbar */}
            {!hideLayout && (
              <Navbar toggleMobileMenu={toggleMobileMenu} />
            )}

          {/* Routes */}
          <main className="flex-1 p-3 sm:p-6 overflow-auto">

            <Routes>

              {/* Public */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password/:token" element={<ResetPassword />} />

              {/* Protected */}
              <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />

              <Route path="/jobs" element={<PrivateRoute><Jobs /></PrivateRoute>} />
              <Route path="/jobs/:id" element={<PrivateRoute><JobDetails /></PrivateRoute>} />
              <Route path="/jobs/edit/:id" element={<PrivateRoute><EditJob /></PrivateRoute>} />

              <Route path="/applications" element={<PrivateRoute><Applications /></PrivateRoute>} />
              <Route path="/applications/:id" element={<PrivateRoute><ApplicationDetails /></PrivateRoute>} />
              <Route path="/applications/edit/:id" element={<PrivateRoute><EditApplication /></PrivateRoute>} />

              <Route path="/crime" element={<PrivateRoute><CrimeReports /></PrivateRoute>} />
              <Route path="/crime/:id" element={<PrivateRoute><CrimeDetails /></PrivateRoute>} />
              <Route path="/crime/edit/:id" element={<PrivateRoute><EditCrime /></PrivateRoute>} />

            </Routes>

          </main>
        </div>
      </div>

    </BrowserRouter>
  );
}

export default App;