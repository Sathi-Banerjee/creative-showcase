import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MockAPI } from '../services/mockData';
import { AuthState } from '../types';

interface LoginProps {
  setAuth: React.Dispatch<React.SetStateAction<AuthState>>;
}

export const LoginPage: React.FC<LoginProps> = ({ setAuth }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Email address is required.');
      return;
    }

    if (!isValidEmail(email)) {
      setError('Invalid email format. Please check your input.');
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    const user = MockAPI.login(email);
    if (user) {
      setAuth({ user, isAuthenticated: true });
      navigate('/profile');
    } else {
      setError('Invalid credentials. User not found or password incorrect.');
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-surface border border-white/5 p-8 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-2">Welcome back</h2>
        <p className="text-secondary mb-8">Enter your details to access your account.</p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-secondary mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent transition-all"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary mb-2">Password</label>
            <input 
              type="password" 
              className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent transition-all"
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError('');
              }}
            />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-zinc-200 transition-colors"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-secondary">
          Don't have an account?{' '}
          <Link to="/signup" className="text-white hover:underline font-medium">Sign up</Link>
        </p>
      </div>
    </div>
  );
};