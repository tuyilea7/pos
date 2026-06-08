// Authentication utilities with Supabase
import { supabase } from './supabase/client';
import { User } from './types';

export async function authenticateUser(email: string, password: string): Promise<User | null> {
  try {
    // Sign in with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError || !authData.user) {
      console.error('Auth error:', authError);
      return null;
    }

    // Get user profile from database
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authData.user.id)
      .single();

    if (profileError || !profile) {
      console.error('Profile error:', profileError);
      return null;
    }

    // Map to our User type
    const user: User = {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      password: '', // Never store password on client
      role: profile.role,
      phone: profile.phone || '',
      status: profile.status,
    };

    return user;
  } catch (error) {
    console.error('Authentication error:', error);
    return null;
  }
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    // Check if user is logged in
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      return null;
    }

    // Get user profile
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single();

    if (error || !profile) {
      return null;
    }

    return {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      password: '',
      role: profile.role,
      phone: profile.phone || '',
      status: profile.status,
    };
  } catch (error) {
    console.error('Get current user error:', error);
    return null;
  }
}

export function setCurrentUser(user: User): void {
  // With Supabase, session is managed automatically
  // This function is kept for compatibility but does nothing
  console.log('User session managed by Supabase');
}

export async function logout(): Promise<void> {
  try {
    await supabase.auth.signOut();
  } catch (error) {
    console.error('Logout error:', error);
  }
}
