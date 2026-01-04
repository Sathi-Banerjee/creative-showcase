import React, { useState, useEffect } from 'react';
import { MemoryRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/Landing';
import { LoginPage } from './pages/Login';
import { SignUpPage } from './pages/SignUp';
import { ProfilePage } from './pages/Profile';
import { PublicProfilePage } from './pages/PublicProfile';
import { AuthState } from './types';
import { MockAPI } from './services/mockData';

const App: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
  });

  useEffect(() => {
    // Check for existing session
    const currentUser = MockAPI.getCurrentUser();
    if (currentUser) {
      setAuth({ user: currentUser, isAuthenticated: true });
    }
  }, []);

  return (
    <Router>
      <div className="bg-background min-h-screen text-primary font-sans selection:bg-accent selection:text-white">
        <Navbar auth={auth} setAuth={setAuth} />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/u/:username" element={<PublicProfilePage />} />
          <Route 
            path="/login" 
            element={auth.isAuthenticated ? <Navigate to="/profile" /> : <LoginPage setAuth={setAuth} />} 
          />
          <Route 
            path="/signup" 
            element={auth.isAuthenticated ? <Navigate to="/profile" /> : <SignUpPage setAuth={setAuth} />} 
          />
          <Route 
            path="/profile" 
            element={auth.isAuthenticated ? <ProfilePage auth={auth} /> : <Navigate to="/login" />} 
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;