'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth-provider';
import authService from '@/services/authService';

export function Navigation() {
  const { logout } = useAuth();
  const [username, setUsername] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Only access localStorage on the client side
    if (typeof window !== 'undefined') {
      setUsername(authService.getUsername());
    }
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10"
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600"
        >
          Student Manager
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex items-center space-x-4"
        >
          <div className="flex space-x-2">
            <Button variant="ghost" className="text-gray-700 dark:text-gray-300" onClick={() => router.push('/dashboard')}>
              Dashboard
            </Button>
            <Button variant="ghost" className="text-gray-700 dark:text-gray-300" onClick={() => router.push('/')}>
              Students
            </Button>
            <Button variant="ghost" className="text-gray-700 dark:text-gray-300">
              Settings
            </Button>
          </div>
          
          {username && (
            <div className="flex items-center space-x-2">
              <span className="text-gray-700 dark:text-gray-300">
                Welcome, {username}
              </span>
              <Button variant="outline" onClick={logout}>
                Logout
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </motion.nav>
  );
}