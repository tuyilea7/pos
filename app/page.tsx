'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { initializeData } from '@/lib/storage';

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      // Initialize mock data (for backward compatibility)
      initializeData();

      // Check if user is already logged in
      const user = await getCurrentUser();
      if (user) {
        // Redirect to appropriate dashboard
        router.push(`/${user.role}`);
      } else {
        // Redirect to login
        router.push('/login');
      }
      setLoading(false);
    };

    checkUser();
  }, [router]);

  if (!loading) return null;

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  );
}
