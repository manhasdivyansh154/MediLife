import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { EmergencyProvider } from './context/EmergencyContext';
import { AppointmentProvider } from './context/AppointmentContext';
import { VaultProvider } from './context/VaultContext';

import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { EmergencySOSFloating } from './components/emergency/EmergencySOSFloating';
import { EmergencyCountdownModal } from './components/emergency/EmergencyCountdownModal';

import { LandingPage } from './pages/LandingPage';
import { MedicinesPage } from './pages/MedicinesPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { VaultPage } from './pages/VaultPage';
import { DonorsPage } from './pages/DonorsPage';
import { DiagnosticsPage } from './pages/DiagnosticsPage';
import { EmergencyPage } from './pages/EmergencyPage';
import { RemindersPage } from './pages/RemindersPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { PatientDashboard } from './pages/PatientDashboard';
import { DoctorDashboard } from './pages/DoctorDashboard';

import './App.css';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={user.role === 'doctor' ? '/doctor-portal' : '/dashboard'} replace />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <EmergencyProvider>
            <AppointmentProvider>
              <VaultProvider>
                <div className="app-root">
                  {/* Top Navigation */}
                  <Navbar />

                  {/* Main Routing Area */}
                  <div className="main-content">
                    <Routes>
                      {/* Public Ecosystem Routes */}
                      <Route path="/" element={<LandingPage />} />
                      <Route path="/medicines" element={<MedicinesPage />} />
                      <Route path="/doctors" element={<DoctorsPage />} />
                      <Route path="/blood-donors" element={<DonorsPage />} />
                      <Route path="/diagnostics" element={<DiagnosticsPage />} />
                      <Route path="/emergency" element={<EmergencyPage />} />

                      {/* Health Vault & Reminders */}
                      <Route path="/vault" element={<VaultPage />} />
                      <Route path="/reminders" element={<RemindersPage />} />

                      {/* Authentication */}
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/register" element={<RegisterPage />} />

                      {/* Role-Based Portals */}
                      <Route
                        path="/dashboard"
                        element={
                          <ProtectedRoute allowedRole="patient">
                            <PatientDashboard />
                          </ProtectedRoute>
                        }
                      />
                      <Route
                        path="/doctor-portal"
                        element={
                          <ProtectedRoute allowedRole="doctor">
                            <DoctorDashboard />
                          </ProtectedRoute>
                        }
                      />

                      {/* Fallback */}
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </div>

                  {/* Global Emergency Modal & Floating Trigger */}
                  <EmergencyCountdownModal />
                  <EmergencySOSFloating />

                  {/* Bottom Footer */}
                  <Footer />
                </div>
              </VaultProvider>
            </AppointmentProvider>
          </EmergencyProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
