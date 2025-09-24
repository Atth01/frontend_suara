// src/App.js
import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import RecordingsPage from './pages/RecordingsPage';

export default function App() {
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem('isLoggedIn') === 'true'
  );
  const [role, setRole] = useState(
    (localStorage.getItem('role') || '').toLowerCase()
  );

  useEffect(() => {
    const syncAuth = () => {
      setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
      setRole((localStorage.getItem('role') || '').toLowerCase());
    };
    window.addEventListener('auth', syncAuth);
    window.addEventListener('storage', syncAuth);
    syncAuth(); // re-check tiap route change
    return () => {
      window.removeEventListener('auth', syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, [location]);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      <Route
        path="/login"
        element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <LoginPage />}
      />
      
      <Route path="/register" element={<RegisterPage />} />
      
      <Route
        path="/dashboard"
        element={isLoggedIn ? <DashboardPage /> : <Navigate to="/login" replace />}
      />

      {/* Hanya anggota yang bisa buka recordings */}
      <Route
        path="/recordings"
        element={
          isLoggedIn && role === 'anggota'
            ? <RecordingsPage />
            : <Navigate to="/login" replace />
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
