import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Spinner } from '../ui/Spinner'; // Assuming you have a Spinner component

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth: boolean; // true = must be logged in, false = must be logged out (like login/signup)
}

export function ProtectedRoute({ children, requireAuth }: ProtectedRouteProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<any>(null);
  const location = useLocation();

  useEffect(() => {
    // 1. Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setIsLoading(false);
    });

    // 2. Listen for auth changes (login/logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // 3. Show loading spinner while checking session
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F9F9FF]">
        <Spinner size="lg" />
      </div>
    );
  }

  // 4. Intercept and redirect logic
  if (requireAuth && !session) {
    // If page requires login and user is NOT logged in -> Redirect to Login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!requireAuth && session) {
    // If page is Login/Signup and user IS logged in -> Redirect to Dashboard
    return <Navigate to="/project" replace />;
  }

  // 5. Render the page if everything is good
  return <>{children}</>;
}