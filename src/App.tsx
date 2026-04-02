import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import TeacherDashboard from './pages/TeacherDashboard';
import ParentDashboard from './pages/ParentDashboard';
import StudentPortal from './pages/StudentPortal';
import PortalSelection from './pages/PortalSelection';
import AuthPage from './pages/AuthPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import EarlyLearnersPage from './pages/EarlyLearnersPage';
import PrimaryPathPage from './pages/PrimaryPathPage';
import DhammaScholarsPage from './pages/DhammaScholarsPage';
import AdultEducationPage from './pages/AdultEducationPage';
import EventsPage from './pages/EventsPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // Only scroll to top if there's no hash anchor (hash scrolling is handled by individual pages)
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/portal" element={<PortalSelection />} />
        <Route path="/auth" element={<AuthPage />} />
        
        {/* Curriculum Routes */}
        <Route path="/curriculum/early-learners" element={<EarlyLearnersPage />} />
        <Route path="/curriculum/primary-path" element={<PrimaryPathPage />} />
        <Route path="/curriculum/dhamma-scholars" element={<DhammaScholarsPage />} />
        <Route path="/curriculum/adult-education" element={<AdultEducationPage />} />
        <Route path="/events" element={<EventsPage />} />
        
        {/* Protected Routes */}
        <Route path="/teacher" element={
          <ProtectedRoute allowedRoles={['teacher']}>
            <TeacherDashboard />
          </ProtectedRoute>
        } />
        <Route path="/parent" element={
          <ProtectedRoute allowedRoles={['parent']}>
            <ParentDashboard />
          </ProtectedRoute>
        } />
        <Route path="/student/:studentId" element={
          <ProtectedRoute allowedRoles={['parent', 'teacher']}>
            <StudentPortal />
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}
