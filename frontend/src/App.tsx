<<<<<<< Updated upstream
// Notice we removed BrowserRouter from the import
import { Routes, Route } from 'react-router-dom'; 
import { ProtectedRoute } from './components/shared/ProtectedRoute';
=======
import { Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from './components/shared/DashboardLayout';
>>>>>>> Stashed changes
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
// import ProjectPage from './pages/ProjectPage';

function App() {
  return (
    // NO BrowserRouter here!
    <Routes>
<<<<<<< Updated upstream
      <Route 
        path="/login" 
=======
      {/* ── All auth pages: standalone, NO AppLayout / NO navbar ── */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route
        path="/login"
>>>>>>> Stashed changes
        element={
          <ProtectedRoute requireAuth={false}>
            <LoginPage />
          </ProtectedRoute>
<<<<<<< Updated upstream
        } 
      />
      <Route 
        path="/sign-up" 
=======
        }
      />

      <Route
        path="/sign-up"
>>>>>>> Stashed changes
        element={
          <ProtectedRoute requireAuth={false}>
            <SignUpPage />
          </ProtectedRoute>
<<<<<<< Updated upstream
        } 
      />
      <Route 
        path="/project" 
=======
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

        <Route 
        path="/update-password" 
        element={
          <ProtectedRoute requireAuth={true}>
            <UpdatePasswordPage />
          </ProtectedRoute>
        } 
      />
 

      {/* ── Authenticated Dashboard Layout (unchanged) ── */}
      <Route
>>>>>>> Stashed changes
        element={
          <ProtectedRoute requireAuth={true}>
            <div>Project Page</div>
          </ProtectedRoute>
<<<<<<< Updated upstream
        } 
      />
    </Routes>
  );
}

export default App;
=======
        }
      >
        <Route path="/project" element={<PlaceholderSection title="Projects" />} />
        <Route path="/statistics" element={<PlaceholderSection title="My Statistics" />} />
        <Route path="/project/epics" element={<PlaceholderSection title="Epics" />} />
        <Route path="/project/tasks" element={<PlaceholderSection title="Tasks" />} />
        <Route path="/project/members" element={<PlaceholderSection title="Members" />} />
        <Route path="/project/details" element={<PlaceholderSection title="Details" />} />
      </Route>
    </Routes>
  );
}
>>>>>>> Stashed changes
