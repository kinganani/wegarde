import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { AppDispatch } from './app/store';
import { fetchIncidents } from './features/incidents/incidentsSlice';
import { fetchStats } from './features/analytics/analyticsSlice';
import { fetchActiveAlerts } from './features/alerts/alertsSlice';

import SplashScreen from './pages/public/SplashScreen';
import Login from './pages/public/Login';
import SignUp from './pages/public/SignUp';
import Onboarding from './pages/public/Onboarding';
import ProDashboard from './pages/pro/Dashboard';
import Analytics from './pages/pro/Analytics';
import Landing from './pages/public/Landing';
import ReportStep1 from './features/incidents/pages/ReportStep1';
import ReportStep2 from './features/incidents/pages/ReportStep2';
import ReportStep3 from './features/incidents/pages/ReportStep3';
import ReportSuccess from './features/incidents/pages/ReportSuccess';

import Mission from './pages/public/Mission';
import Whitepaper from './pages/public/Whitepaper';
import Contact from './pages/public/Contact';
import ProMap from './pages/pro/Map';
import Community from './pages/pro/Community';
import ProSettings from './pages/pro/Settings';
import IncidentDetail from './pages/pro/IncidentDetail';
import Incidents from './pages/pro/Incidents';
import CitoyenDashboard from './pages/citoyen/CitoyenDashboard';

import ProtectedRoute from './components/ProtectedRoute';
import SuperAdminEntry from './pages/superadmin';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const dispatch = useDispatch<AppDispatch>();

  // Initialize global state
  useEffect(() => {
    if (!showSplash) {
      dispatch(fetchIncidents());
      dispatch(fetchStats());
      dispatch(fetchActiveAlerts());
    }
  }, [showSplash, dispatch]);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/whitepaper" element={<Whitepaper />} />
        <Route path="/contact" element={<Contact />} />

        {/* Protected Routes – Pro / Admin */}
        <Route path="/map" element={<ProtectedRoute><ProMap /></ProtectedRoute>} />
        <Route path="/pro/dashboard" element={<ProtectedRoute><ProDashboard /></ProtectedRoute>} />
        <Route path="/pro/incidents" element={<ProtectedRoute><Incidents /></ProtectedRoute>} />
        <Route path="/pro/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        <Route path="/pro/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
        <Route path="/pro/settings" element={<ProtectedRoute><ProSettings /></ProtectedRoute>} />
        <Route path="/pro/incident/:id" element={<ProtectedRoute><IncidentDetail /></ProtectedRoute>} />
        <Route path="/pro/incidents/:id" element={<ProtectedRoute><IncidentDetail /></ProtectedRoute>} />

        {/* Protected Routes – Citizen */}
        <Route path="/citoyen/dashboard" element={<ProtectedRoute><CitoyenDashboard /></ProtectedRoute>} />

        {/* Super Admin Isolated Route */}
        <Route path="/secret-admin" element={<SuperAdminEntry />} />

        <Route path="/report/step1" element={<ReportStep1 />} />
        <Route path="/report/step2" element={<ReportStep2 />} />
        <Route path="/report/step3" element={<ReportStep3 />} />
        <Route path="/report/success" element={<ReportSuccess />} />
      </Routes>
    </Router>
  );
}

export default App;
