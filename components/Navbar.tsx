import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthState } from '../types';
import { MockAPI } from '../services/mockData';

interface NavbarProps {
  auth: AuthState;
  setAuth: React.Dispatch<React.SetStateAction<AuthState>>;
}

export const Navbar: React.FC<NavbarProps> = ({ auth, setAuth }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    MockAPI.logout();
    setAuth({ user: null, isAuthenticated: false });
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Creative-Showcase
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            {auth.isAuthenticated && auth.user ? (
              <>
                <Link 
                  to="/profile" 
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/profile') ? 'bg-white/10 text-white' : 'text-secondary hover:text-white'}`}
                >
                  My Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-md text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  Logout
                </button>
                <Link to="/profile">
                  <div className="h-8 w-8 rounded-full overflow-hidden border border-white/10">
                     <img 
                       src={auth.user.avatar} 
                       alt={auth.user.username} 
                       className="h-full w-full object-cover"
                     />
                  </div>
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-secondary hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-white text-black hover:bg-zinc-200 px-4 py-2 rounded-full text-sm font-bold transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
