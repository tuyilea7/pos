'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { authenticateUser, setCurrentUser } from '@/lib/auth';
import { MOCK_USERS } from '@/lib/mock-data';
import { PWAInstallPrompt } from '@/components/pwa-install-prompt';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await authenticateUser(email, password);

      if (user) {
        router.push(`/${user.role}`);
      } else {
        setError('Invalid email or password');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (role: 'admin' | 'storekeeper' | 'waiter') => {
    const user = MOCK_USERS.find(u => u.role === role);
    if (user) {
      setEmail(user.email);
      setPassword(user.password);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center login-hero p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 -top-48 -left-48 bg-amber-500/10 rounded-full blur-3xl"></div>
        <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-amber-600/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 relative z-10">
        {/* Login Form */}
        <Card className="w-full shadow-2xl border-amber-200/20 fade-in-up">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4 pour-animation">
              <div className="w-20 h-20 bar-gradient rounded-full flex items-center justify-center shadow-lg">
                <span className="text-4xl">🍺</span>
              </div>
            </div>
            <CardTitle className="text-3xl font-bold bg-clip-text text-transparent bar-gradient-light">
              Bar Management System
            </CardTitle>
            <CardDescription className="text-base">
              Sign in to access your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="user@demo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && (
                <div className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 p-3 rounded-md">
                  {error}
                </div>
              )}
              <Button type="submit" className="w-full bar-gradient hover:opacity-90 text-white font-semibold py-6 btn-ripple" disabled={loading}>
                {loading ? (
                  <span className="flex items-center justify-center">
                    <span className="spinner w-5 h-5 mr-2"></span>
                    Signing in...
                  </span>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Demo Accounts */}
        <div className="space-y-4 fade-in-up" style={{animationDelay: '0.2s'}}>
          <h2 className="text-2xl font-bold text-center mb-6 text-white">Demo Accounts</h2>
          
          <Card className="cursor-pointer hover-lift product-card" onClick={() => quickLogin('admin')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl">👨‍💼</span>
                </div>
                <span>Admin (Boss)</span>
              </CardTitle>
              <CardDescription className="ml-15">
                <span className="font-semibold">Email:</span> admin@gmail.com<br />
                <span className="font-semibold">Password:</span> 12345678
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="cursor-pointer hover-lift product-card" onClick={() => quickLogin('storekeeper')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl">📦</span>
                </div>
                <span>Store Keeper</span>
              </CardTitle>
              <CardDescription className="ml-15">
                <span className="font-semibold">Email:</span> storekeeper@demo.com<br />
                <span className="font-semibold">Password:</span> 12345678
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="cursor-pointer hover-lift product-card" onClick={() => quickLogin('waiter')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl">🍽️</span>
                </div>
                <span>Waiter</span>
              </CardTitle>
              <CardDescription className="ml-15">
                <span className="font-semibold">Email:</span> waiter@demo.com<br />
                <span className="font-semibold">Password:</span> 12345678
              </CardDescription>
            </CardHeader>
          </Card>

          <p className="text-sm text-center text-amber-200">
            ✨ Click on any card to auto-fill credentials
          </p>
        </div>
      </div>

      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
    </div>
  );
}
