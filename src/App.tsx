import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ConfirmationScreen } from './pages/ConfirmationScreen/ConfirmationScreen';
import { TestCreationView } from './pages/TestCreationView/TestCreationView';
import { LoginScreen } from './pages/LoginScreen/LoginScreen';
import { ChapterWiseSetup } from './pages/ChapterWiseSetup/ChapterWiseSetup';
import { AllTestsManagement } from './pages/AllTestsManagement/AllTestsManagement';
import './App.css';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem('token');
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <>{children}</>;
};

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<LoginScreen />} />
        
        {/* Protected Routes */}
        <Route path="/chapter-wise" element={<ProtectedRoute><ChapterWiseSetup /></ProtectedRoute>} />
        <Route path="/test-creation" element={<ProtectedRoute><TestCreationView /></ProtectedRoute>} />
        <Route path="/confirmation" element={<ProtectedRoute><ConfirmationScreen /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><AllTestsManagement /></ProtectedRoute>} />

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
