import { Routes, Route, Navigate } from 'react-router-dom';
import SignUpPage from './pages/SignUpPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<div>Login page — coming Day 03</div>} />
     <Route path="/sign-up" element={<SignUpPage />} />
      <Route
        path="/project"
        element={<div>Projects page — coming Week 03</div>}
      />
    </Routes>
  );
}
