import { Routes, Route, Navigate } from 'react-router-dom';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage'; // Make sure to import this
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import { ProtectedRoute } from './components/shared/ProtectedRoute';

export default function App() {
  return (

    <Routes>
      {/* Redirect root to login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Auth Routes (Only accessible if NOT logged in) */}
      <Route 
        path="/login" 
        element={
          <ProtectedRoute requireAuth={false}>
            <LoginPage />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/sign-up" 
        element={
          <ProtectedRoute requireAuth={false}>
            <SignUpPage />
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/forgot-password" 
        element={
          <ProtectedRoute requireAuth={false}>
            <ForgotPasswordPage />
          </ProtectedRoute>
        } 
      />

      {/* Protected Routes (Only accessible if logged in) */}
      <Route
        path="/project"
        element={
          <ProtectedRoute requireAuth={true}>
            <div>Projects page — coming Week 03</div>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}