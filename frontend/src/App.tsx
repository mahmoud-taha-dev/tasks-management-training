// Notice we removed BrowserRouter from the import
import { Routes, Route } from 'react-router-dom'; 
import { ProtectedRoute } from './components/shared/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
// import ProjectPage from './pages/ProjectPage';

function App() {
  return (
    // NO BrowserRouter here!
    <Routes>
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
        path="/project" 
        element={
          <ProtectedRoute requireAuth={true}>
            <div>Project Page</div>
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

export default App;