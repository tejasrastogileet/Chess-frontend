import React, { useState } from 'react';
import { Menu, X, Crown, LogIn, UserPlus, LayoutDashboard } from 'lucide-react';
import AuthModal from './AuthModal';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const userId = sessionStorage.getItem('user');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');

    const handlePlayClick = () => {
    navigate('/dashboard'); 
  };

  const handleLogin = () => {
    setAuthMode('login');
    setShowAuthModal(true);
  };

  const handleRegister = () => {
    setAuthMode('register');
    setShowAuthModal(true);
  };

  const handleAuthSuccess = () => {
    setIsLoggedIn(true);
    setShowAuthModal(false);
  };

  return (
    <>
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm shadow-lg z-50 border-b border-accent-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-accent-500 to-accent-400 p-2 rounded-lg">
                <Crown className="h-6 w-6 text-gray-900" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-accent-400 to-accent-300 bg-clip-text text-transparent">
                KnightArena
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-accent-400 transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-gray-300 hover:text-accent-400 transition-colors">
                How It Works
              </a>
              <a href="#contact" className="text-gray-300 hover:text-accent-400 transition-colors">
                Contact
              </a>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              {!userId ? (
                <>
                  <button 
                    onClick={handleLogin}
                    className="flex items-center space-x-2 px-4 py-2 text-accent-400 border border-accent-400 rounded-lg hover:bg-accent-400/10 transition-all duration-200 hover:scale-105"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>Login</span>
                  </button>
                  <button 
                    onClick={handleRegister}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-accent-500 to-accent-400 text-gray-900 rounded-lg hover:from-accent-600 hover:to-accent-500 transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-glow-md"
                  >
                    <UserPlus className="h-4 w-4" />
                    <span>Register</span>
                  </button>
                </>
              ) : (
                <button onClick={handlePlayClick}
                 className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-accent-500 to-accent-400 text-gray-900 rounded-full hover:from-accent-600 hover:to-accent-500 transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-glow-md font-semibold">
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Dashboard</span>
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-accent-400 transition-colors"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-gray-800/95 border-t border-accent-500/20">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="#features" className="block px-3 py-2 text-gray-300 hover:text-accent-400 transition-colors">
                  Features
                </a>
                <a href="#how-it-works" className="block px-3 py-2 text-gray-300 hover:text-accent-400 transition-colors">
                  How It Works
                </a>
                <a href="#contact" className="block px-3 py-2 text-gray-300 hover:text-accent-400 transition-colors">
                  Contact
                </a>
                <div className="pt-4 space-y-2">
                  {!userId ? (
                    <>
                      <button 
                        onClick={handleLogin}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-accent-400 border border-accent-400 rounded-lg hover:bg-accent-400/10 transition-all"
                      >
                        <LogIn className="h-4 w-4" />
                        <span>Login</span>
                      </button>
                      <button 
                        onClick={handleRegister}
                        className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-accent-500 to-accent-400 text-gray-900 rounded-lg hover:from-accent-600 hover:to-accent-500 transition-all font-semibold"
                      >
                        <UserPlus className="h-4 w-4" />
                        <span>Register</span>
                      </button>
                    </>
                  ) : (
                    <button onClick={handlePlayClick} className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-accent-500 to-accent-400 text-gray-900 rounded-full hover:from-accent-600 hover:to-accent-500 transition-all font-semibold">
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Dashboard</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode={authMode}
        onSuccess={handleAuthSuccess}
        onSwitchMode={(mode) => setAuthMode(mode)}
      />
    </>
  );
};

export default Navbar;