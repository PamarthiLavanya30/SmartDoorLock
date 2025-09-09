import React from "react";
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

import ContactSupport from "./components/LoginForm/ContactSupport";
import PermissionPage from "./pages/PermissionPage";
import DashboardPage from "./pages/DashboardPage";
import RolePage from "./pages/RolePage";
import UserPage from "./pages/UserPage";
import NotFoundPage from "./components/NotFoundPage";
import Login from "./components/LoginForm";
import UserDashboard from "./pages/NormalUserPage";
import PrivateRoute from "./components/PrivateRoute";
import Layout from "./Layout";

import ForgotPassword from "./pages/auth/ForgotPassword";
import VerifyOTP from "./pages/auth/VerifyOTP";
import ResetPassword from "./pages/auth/ResetPassword";


function App() {
  const role = localStorage.getItem("role");
  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* User Dashboard Route */}
        <Route
          path="/user/dashboard"
          element={
            <PrivateRoute role="user">
              <Layout role={role}>
                <UserDashboard />
              </Layout>
            </PrivateRoute>
          }
        />

        {/* Admin Dashboard & Subroutes */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute role="admin">
              <Layout role={role}>
                <DashboardPage />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route path="/ForgotPassword" element={<ForgotPassword />} />
<Route path="/verify-otp" element={<VerifyOTP />} />
<Route path="/reset-password" element={<ResetPassword />} />


        <Route
          path="/admin/dashboard/users"
          element={
            <PrivateRoute role="admin">
              <Layout role={role}>
                <UserPage />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/dashboard/roles"
          element={
            <PrivateRoute role="admin">
              <Layout role={role}>
                <RolePage />
              </Layout>
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/dashboard/permissions"
          element={
            <PrivateRoute role="admin">
              <Layout role={role}>
                <PermissionPage />
              </Layout>
            </PrivateRoute>
          }
        />

        {/* Contact Support Standalone Route */}
        <Route path="/support" element={<ContactSupport />} />

        {/* Catch-all for 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;
