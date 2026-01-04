import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MockAPI } from '../services/mockData';
import { AuthState } from '../types';
import { User } from '../types';

interface SignUpProps {
  setAuth: React.Dispatch<React.SetStateAction<AuthState>>;
}

export const SignUpPage: React.FC<SignUpProps> = ({ setAuth }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username.trim()) {
      setError('Username is required.');
      return;
    }

    if (username.length < 3) {
      setError('Username must be at least 3 characters long.');
      return;
    }

    if (!isValidEmail(email)) {
      setError('Invalid email format. Please enter a valid email address.');
      return;
    }
    
    if (!password) {
      setError('Password is required.');
      return;
    }

    if (password.length < 6) {
      setError('Password too short. It must be at least 6 characters.');
      return;
    }

    const newUser: User = {
      id: Date.now().toString(),
      username,
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      bio: 'New member of the community.'
    };

    const success = MockAPI.createUser(newUser);
    if (success) {
      MockAPI.login(email);
      setAuth({ user: newUser, isAuthenticated: true });
      navigate('/profile');
    } else {
      setError('Registration failed. Username or Email already taken.');
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-surface border border-white/5 p-8 rounded-2xl shadow-2xl">
        <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
        <p className="text-secondary mb-8">Join the community today.</p>

        <form onSubmit={handleSignUp} className="space-y-6">
           <div>
            <label className="block text-sm font-medium text-secondary mb-2">Username</label>
            <input 
              type="text" 
              className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-accent transition-all"
              placeholder="cool_photographer"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError('');
              }}
            />
          </div>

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
              placeholder="Create a password"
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
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-secondary">
          Already have an account?{' '}
          <Link to="/login" className="text-white hover:underline font-medium">Log in</Link>
        </p>
      </div>
    </div>
  );
};