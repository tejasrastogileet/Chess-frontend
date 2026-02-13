import React, { useState } from 'react';
import { Play, Crown, ArrowRight } from 'lucide-react';
import AuthModal from './AuthModal';
import { useNavigate } from 'react-router-dom';
const CallToAction = () => {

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

  return (<>
    <section className="py-20 bg-gradient-to-br from-slate-900 via-green-950 to-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-32 left-10 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 right-10 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-accent-500/20 rounded-full mb-6 border border-accent-500/40">
            <Crown className="h-10 w-10 text-accent-300" />
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Master Strategic Chess?
          </h2>

          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of serious chess players who have elevated their game with KnightArena.
            Challenge friends, play against AI, and experience chess at the highest level.
          </p>
        </div>




        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">

          {userId ?
            (<button onClick={handlePlayClick}
              className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-400 text-gray-900 rounded-xl font-bold text-lg hover:from-accent-600 hover:to-accent-500 transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-glow-md group">
              <Play className="h-6 w-6 group-hover:scale-110 transition-transform" />
              <span>Start Playing Free</span>
            </button>) :
            (<button onClick={handleLogin}
              className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-400 text-gray-900 rounded-xl font-bold text-lg hover:from-accent-600 hover:to-accent-500 transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-glow-md group">
              <Play className="h-6 w-6 group-hover:scale-110 transition-transform" />
              <span>Start Playing Free</span>
            </button>)
          }


          <button onClick={handleRegister}
            className="flex items-center space-x-3 px-8 py-4 bg-white/5 text-white rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-200 border border-accent-400/40 group">
            <span>Create Account</span>
            <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Features Preview */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-accent-400/20">
            <div className="text-accent-300 text-2xl mb-2">🎤</div>
            <h3 className="text-white font-bold mb-2">Voice Control</h3>
            <p className="text-gray-300 text-sm">Command your pieces with your voice</p>
          </div>

          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-accent-400/20">
            <div className="text-accent-300 text-2xl mb-2">🧠</div>
            <h3 className="text-white font-bold mb-2">AI Analysis</h3>
            <p className="text-gray-300 text-sm">Learn from advanced strategic analysis</p>
          </div>

          <div className="bg-gray-800/40 backdrop-blur-sm rounded-2xl p-6 border border-accent-400/20">
            <div className="text-accent-300 text-2xl mb-2">📹</div>
            <h3 className="text-white font-bold mb-2">Video Calls</h3>
            <p className="text-gray-300 text-sm">Play face-to-face with friends</p>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm mb-4">Trusted by serious chess players</p>
          <div className="flex justify-center items-center space-x-6 text-accent-300 font-bold">
            <div className="text-2xl">10K+</div>
            <div className="w-1 h-1 bg-accent-400 rounded-full"></div>
            <div className="text-2xl">50K+</div>
            <div className="w-1 h-1 bg-accent-400 rounded-full"></div>
            <div className="text-2xl">4.9★</div>
          </div>
          <div className="flex justify-center items-center space-x-6 text-gray-400 text-sm mt-2">
            <span>Players</span>
            <span></span>
            <span>Games</span>
            <span></span>
            <span>Rating</span>
          </div>
        </div>
      </div>
    </section>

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

export default CallToAction;