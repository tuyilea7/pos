'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/lib/supabase/client';
import { getProducts, getOrders } from '@/lib/storage';

export default function TestConnectionPage() {
  const [results, setResults] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    runTests();
  }, []);

  const runTests = async () => {
    const testResults: any = {
      timestamp: new Date().toISOString(),
    };

    // Test 1: Environment variables
    testResults.env = {
      supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL || 'NOT SET',
      supabaseKeyExists: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    };

    // Test 2: Supabase connection
    try {
      const { data, error } = await supabase.from('products').select('count');
      testResults.supabaseConnection = {
        status: error ? 'FAILED' : 'SUCCESS',
        error: error?.message || null,
      };
    } catch (err: any) {
      testResults.supabaseConnection = {
        status: 'ERROR',
        error: err.message,
      };
    }

    // Test 3: Get products
    try {
      const products = await getProducts();
      testResults.products = {
        status: 'SUCCESS',
        count: products.length,
        sample: products.slice(0, 2).map(p => ({ id: p.id, name: p.name })),
      };
    } catch (err: any) {
      testResults.products = {
        status: 'ERROR',
        error: err.message,
      };
    }

    // Test 4: Get orders
    try {
      const orders = await getOrders();
      testResults.orders = {
        status: 'SUCCESS',
        count: orders.length,
      };
    } catch (err: any) {
      testResults.orders = {
        status: 'ERROR',
        error: err.message,
      };
    }

    // Test 5: Auth session
    try {
      const { data: { session } } = await supabase.auth.getSession();
      testResults.auth = {
        status: session ? 'LOGGED IN' : 'NOT LOGGED IN',
        user: session?.user?.email || null,
      };
    } catch (err: any) {
      testResults.auth = {
        status: 'ERROR',
        error: err.message,
      };
    }

    setResults(testResults);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4">Running diagnostics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>🔧 Bar POS System Diagnostics</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-auto text-sm">
              {JSON.stringify(results, null, 2)}
            </pre>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span>Supabase URL:</span>
              <span className={results.env?.supabaseUrl !== 'NOT SET' ? 'text-green-600' : 'text-red-600'}>
                {results.env?.supabaseUrl !== 'NOT SET' ? '✅ SET' : '❌ NOT SET'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Supabase Key:</span>
              <span className={results.env?.supabaseKeyExists ? 'text-green-600' : 'text-red-600'}>
                {results.env?.supabaseKeyExists ? '✅ SET' : '❌ NOT SET'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Database Connection:</span>
              <span className={results.supabaseConnection?.status === 'SUCCESS' ? 'text-green-600' : 'text-red-600'}>
                {results.supabaseConnection?.status === 'SUCCESS' ? '✅ CONNECTED' : '❌ FAILED'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Products Loaded:</span>
              <span className={results.products?.status === 'SUCCESS' ? 'text-green-600' : 'text-red-600'}>
                {results.products?.status === 'SUCCESS' ? `✅ ${results.products.count} products` : '❌ FAILED'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Auth Status:</span>
              <span className={results.auth?.status === 'LOGGED IN' ? 'text-green-600' : 'text-yellow-600'}>
                {results.auth?.status === 'LOGGED IN' ? '✅ LOGGED IN' : '⚠️ NOT LOGGED IN'}
              </span>
            </div>
          </CardContent>
        </Card>

        {results.supabaseConnection?.status !== 'SUCCESS' && (
          <Card className="border-red-500">
            <CardHeader>
              <CardTitle className="text-red-600">⚠️ Connection Issue Detected</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 mb-4">
                The app cannot connect to Supabase. This usually means environment variables are not set in Vercel.
              </p>
              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded">
                <p className="font-semibold mb-2">To fix:</p>
                <ol className="list-decimal list-inside space-y-1 text-sm">
                  <li>Go to Vercel Dashboard</li>
                  <li>Settings → Environment Variables</li>
                  <li>Add: NEXT_PUBLIC_SUPABASE_URL</li>
                  <li>Add: NEXT_PUBLIC_SUPABASE_ANON_KEY</li>
                  <li>Redeploy the app</li>
                </ol>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="text-center text-sm text-gray-500">
          <p>Test completed at: {results.timestamp}</p>
          <p className="mt-2">
            <a href="/login" className="text-blue-600 hover:underline">← Back to Login</a>
          </p>
        </div>
      </div>
    </div>
  );
}
