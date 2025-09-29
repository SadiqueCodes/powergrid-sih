import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { useAuth } from './contexts/AuthContext';
import { useLanguage } from './contexts/LanguageContext';

// Import pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import EmployeeDashboard from './pages/employee/Dashboard';
import EmployeeTickets from './pages/employee/TicketsComplete';
import CreateTicket from './pages/employee/CreateTicket';
import EmployeeChat from './pages/employee/Chat';
import EmployeeKnowledge from './pages/employee/Knowledge';
import EmployeeProfile from './pages/employee/Profile';
import AdminDashboard from './pages/admin/DashboardComplete';
import AdminTickets from './pages/admin/TicketsComplete';
import AdminUsers from './pages/admin/UsersComplete';
import AdminTeams from './pages/admin/TeamsComplete';
import AdminAnalytics from './pages/admin/AnalyticsComplete';
import AdminSettings from './pages/admin/SettingsComplete';

// Layout components
import EmployeeLayout from './components/layouts/EmployeeLayout';
import AdminLayout from './components/layouts/AdminLayout';
import PublicLayout from './components/layouts/PublicLayout';

function App() {
  const { user, loading, checkAuth } = useAuth();
  const { language } = useLanguage();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    // Set document direction and font family based on language
    document.documentElement.lang = language;
    document.body.style.fontFamily = language === 'hindi' 
      ? '"Noto Sans Devanagari", "Inter", sans-serif'
      : '"Inter", sans-serif';
  }, [language]);

  // Loading screen
  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        bgcolor="background.default"
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  // Public routes (not authenticated)
  if (!user) {
    return (
      <PublicLayout>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </PublicLayout>
    );
  }

  // Admin routes
  if (user.role === 'admin' || user.role === 'manager') {
    return (
      <AdminLayout>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/tickets" element={<AdminTickets />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/teams" element={<AdminTeams />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/profile" element={<EmployeeProfile />} />
          <Route path="/chat" element={<EmployeeChat />} />
          <Route path="/knowledge" element={<EmployeeKnowledge />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </AdminLayout>
    );
  }

  // Employee routes
  return (
    <EmployeeLayout>
      <Routes>
        <Route path="/" element={<EmployeeDashboard />} />
        <Route path="/tickets" element={<EmployeeTickets />} />
        <Route path="/tickets/new" element={<CreateTicket />} />
        <Route path="/chat" element={<EmployeeChat />} />
        <Route path="/knowledge" element={<EmployeeKnowledge />} />
        <Route path="/profile" element={<EmployeeProfile />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </EmployeeLayout>
  );
}

export default App;