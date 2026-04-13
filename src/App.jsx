import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useApp } from './context/AppContext';

import Login from './pages/Login';
import PatientDashboard from './pages/PatientDashboard';
import RequestForm from './pages/RequestForm';
import AIChat from './pages/AIChat';
import ProviderMatch from './pages/ProviderMatch';
import ProviderDashboard from './pages/ProviderDashboard';
import AdminDashboard from './pages/AdminDashboard';

const ROLE_HOME = {
  patient: '/patient/dashboard',
  provider: '/provider/dashboard',
  admin: '/admin/dashboard',
};

function ProtectedRoute({ children, allowedRole }) {
  const { user } = useApp();
  if (!user) return <Navigate to="/" replace />;
  if (user.role !== allowedRole) return <Navigate to={ROLE_HOME[user.role]} replace />;
  return children;
}

export default function App() {
  const { user } = useApp();

  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route
          path="/"
          element={user ? <Navigate to={ROLE_HOME[user.role]} replace /> : <Login />}
        />

        {/* Patient routes */}
        <Route
          path="/patient/dashboard"
          element={<ProtectedRoute allowedRole="patient"><PatientDashboard /></ProtectedRoute>}
        />
        <Route
          path="/patient/request"
          element={<ProtectedRoute allowedRole="patient"><RequestForm /></ProtectedRoute>}
        />
        <Route
          path="/patient/chat"
          element={<ProtectedRoute allowedRole="patient"><AIChat /></ProtectedRoute>}
        />
        <Route
          path="/patient/match"
          element={<ProtectedRoute allowedRole="patient"><ProviderMatch /></ProtectedRoute>}
        />

        {/* Provider routes */}
        <Route
          path="/provider/dashboard"
          element={<ProtectedRoute allowedRole="provider"><ProviderDashboard /></ProtectedRoute>}
        />

        {/* Admin routes */}
        <Route
          path="/admin/dashboard"
          element={<ProtectedRoute allowedRole="admin"><AdminDashboard /></ProtectedRoute>}
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
