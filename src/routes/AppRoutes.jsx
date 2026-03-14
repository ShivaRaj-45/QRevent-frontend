import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';

// Pages
import Login from '../pages/Login';
import Register from '../pages/Register';
import Events from '../pages/Events';
import Dashboard from '../pages/Dashboard';
import RegisterEvent from '../pages/RegisterEvent';
import CheckIn from '../pages/CheckIn';

const AppRoutes = () => {
  return (
    <main className="main-content">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/events" replace />} />
        <Route path="/events" element={<Events />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Authenticated Routes */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/events/:id" 
          element={
            <ProtectedRoute>
              {/* Event details page handled inside Dashboard or separate component */}
              <Dashboard /> 
            </ProtectedRoute>
          } 
        />

        {/* Organizer Routes */}
        <Route 
          path="/create-event" 
          element={
            <ProtectedRoute requireRole="ORGANIZER">
              <RegisterEvent />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/checkin/:eventId" 
          element={
            <ProtectedRoute requireRole="ORGANIZER">
              <CheckIn />
            </ProtectedRoute>
          } 
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/events" replace />} />
      </Routes>
    </main>
  );
};

export default AppRoutes;
