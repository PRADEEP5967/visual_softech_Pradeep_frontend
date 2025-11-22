'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import authService from '@/services/authService';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Check if we're on the client side
    if (typeof window !== 'undefined') {
      // Check if user is authenticated
      const authStatus = authService.isAuthenticated();
      setIsAuthenticated(authStatus);
      
      if (!authStatus) {
        // Redirect to login page if not authenticated
        router.push('/auth/login');
      }
    }
  }, [router]);

  // Show nothing while checking authentication status
  if (isAuthenticated === null) {
    return null;
  }

  // Render children if authenticated
  return <>{children}</>;
}