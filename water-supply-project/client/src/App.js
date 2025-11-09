import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import { ToastContainer } from 'react-toastify';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import AdminReportPage from './pages/AdminReportPage';
import UserLogin from './pages/UserLogin';
import UserLandingPage from './pages/UserLandingPage';
import AdminLandingPage from './pages/AdminLandingPage';
import AdminBillsPage from './pages/AdminBillsPage';
import ProtectedRoute from './components/ProtectedRoute';
import ForgotPassword from "./pages/ForgotPassword";

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Router>
        <div className="App">
          <Navbar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={
                <ProtectedRoute allowedRole="user">
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/admin/bills" element={<AdminBillsPage />} />
              <Route path="/user-login" element={<UserLogin />} />
              <Route path="/welcome" element={
                <ProtectedRoute allowedRole="user">
                  <UserLandingPage />
                </ProtectedRoute>
              } />
              <Route path="/admin-landing" element={
                <ProtectedRoute allowedRole="admin">
                  <AdminLandingPage />
                </ProtectedRoute>
              } />
              <Route path="/admin/dashboard" element={
                <ProtectedRoute allowedRole="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/reports" element={
                <ProtectedRoute allowedRole="admin">
                  <AdminReportPage />
                </ProtectedRoute>
              } />
            </Routes>
          </div>
          <ToastContainer position="top-right" autoClose={3000} />
        </div>
      </Router>
    </Suspense>
  );
}

export default App;
