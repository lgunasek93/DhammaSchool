import React, { useContext, useState, useEffect, useCallback } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { Loader2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: ('teacher' | 'parent')[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { session, user, profile, loading } = useContext(AuthContext);
  const location = useLocation();
  const [retryCount, setRetryCount] = useState(0);
  const [profileError, setProfileError] = useState(false);

  // If session exists but profile is null, retry fetching a few times
  // (the DB trigger that creates the profile may take a moment)
  useEffect(() => {
    if (!loading && session && !profile && retryCount < 3) {
      const timer = setTimeout(() => {
        setRetryCount(prev => prev + 1);
        // Force a re-check by triggering a state update in auth context
        // We do this by calling getSession again
        supabase.auth.getSession();
      }, 1500);
      return () => clearTimeout(timer);
    }
    if (!loading && session && !profile && retryCount >= 3) {
      setProfileError(true);
    }
  }, [loading, session, profile, retryCount]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  // If specific roles are required, check against the profile
  if (allowedRoles && profile && !allowedRoles.includes(profile.role)) {
    if (profile.role === 'teacher') return <Navigate to="/teacher" replace />;
    if (profile.role === 'parent') return <Navigate to="/parent" replace />;
  }

  // Profile hasn't loaded yet — still retrying
  if (!profile && !profileError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-4">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
        <p className="text-on-surface-variant text-sm">Setting up your profile...</p>
      </div>
    );
  }

  // Profile failed to load after retries
  if (!profile && profileError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background gap-6 px-6 text-center">
        <AlertCircle className="w-12 h-12 text-error" />
        <div>
          <h2 className="font-headline text-2xl text-on-surface mb-2">Profile Not Found</h2>
          <p className="text-on-surface-variant max-w-md">
            Your account was created but your profile hasn't been set up yet. This can happen if the database trigger hasn't run. Please try again or contact an administrator.
          </p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => { setRetryCount(0); setProfileError(false); }}
            className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-bold hover:scale-105 transition-transform"
          >
            Retry
          </button>
          <button 
            onClick={async () => { await supabase.auth.signOut(); window.location.href = '/'; }}
            className="bg-surface-container text-on-surface-variant px-6 py-2.5 rounded-full font-bold hover:scale-105 transition-transform"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
