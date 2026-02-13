import React, { useState } from 'react';
import AuthModal from './AuthModal';
import { Play, Zap, Brain, Mic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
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


  const handleAuthSuccess = () => {
    setIsLoggedIn(true);
    setShowAuthModal(false);
  };

  const chessPieces = {
    'white-king': '♔',
    'white-queen': '♕',
    'white-rook': '♖',
    'white-bishop': '♗',
    'white-knight': '♘',
    'white-pawn': '♙',
    'black-king': '♚',
    'black-queen': '♛',
    'black-rook': '♜',
    'black-bishop': '♝',
    'black-knight': '♞',
    'black-pawn': '♟'
  };

  // Initial chess board setup
  const initialBoard = [
    ['black-rook', 'black-knight', 'black-bishop', 'black-queen', 'black-king', 'black-bishop', 'black-knight', 'black-rook'],
    ['black-pawn', 'black-pawn', 'black-pawn', 'black-pawn', 'black-pawn', 'black-pawn', 'black-pawn', 'black-pawn'],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    ['white-pawn', 'white-pawn', 'white-pawn', 'white-pawn', 'white-pawn', 'white-pawn', 'white-pawn', 'white-pawn'],
    ['white-rook', 'white-knight', 'white-bishop', 'white-queen', 'white-king', 'white-bishop', 'white-knight', 'white-rook']
  ];

  return (
    <>
      <section className="min-h-screen bg-gradient-to-br from-slate-900 via-green-950 to-slate-900 relative overflow-hidden pt-20">
        {/* Subtle gradient accent lines */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-32 left-10 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-32 right-10 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text */}
            <div className="text-center lg:text-left">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                Every Move.
                <span className="block bg-gradient-to-r from-accent-400 to-accent-300 bg-clip-text text-transparent">
                  Calculated.
                </span>
              </h1>

              <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
                KnightArena combines competitive multiplayer chess with advanced AI analysis to evaluate positions, predict outcomes, and recommend optimal strategies—turning every game into a learning experience.
              </p>

              <div className="flex flex-wrap gap-6 text-gray-400 mb-8 text-sm md:text-base">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-accent-400 rounded-full mr-2"></div>
                  Live Matches
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-accent-400 rounded-full mr-2"></div>
                  AI Strategy Engine
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-accent-400 rounded-full mr-2"></div>
                  Smart Move Insights
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                {userId ?
                  (<button onClick={handlePlayClick}
                    className="flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-400 text-gray-900 rounded-xl font-bold hover:shadow-glow-md transition-all duration-200 hover:scale-105 shadow-lg">
                    <Play className="h-5 w-5" />
                    <span>Start Playing</span>
                  </button>) :
                  (<button onClick={handleLogin}
                    className="flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-accent-500 to-accent-400 text-gray-900 rounded-xl font-bold hover:shadow-glow-md transition-all duration-200 hover:scale-105 shadow-lg">
                    <Play className="h-5 w-5" />
                    <span>Start Playing</span>
                  </button>)
                }

                <button className="flex items-center justify-center space-x-2 px-8 py-4 bg-white/5 text-white rounded-xl font-semibold hover:bg-white/10 transition-all duration-200 border border-accent-500/40 hover:border-accent-400">
                  <Brain className="h-5 w-5" />
                  <span>Watch Demo</span>
                </button>
              </div>
            </div>

            {/* Right Side - Chess Board Visual */}
            <div className="relative">
              <div className="bg-gray-800/40 backdrop-blur-sm rounded-3xl p-8 border border-accent-400/20 shadow-2xl" style={{boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)'}}>
                <div className="grid grid-cols-8 gap-1 mb-4">
                  {initialBoard.map((row, rowIndex) =>
                    row.map((piece, colIndex) => {
                      const isLight = (rowIndex + colIndex) % 2 === 0;
                      return (
                        <div
                          key={`${rowIndex}-${colIndex}`}
                          className={`aspect-square rounded-sm flex items-center justify-center text-2xl ${isLight ? 'bg-amber-100' : 'bg-amber-900'
                            }`}
                        >
                          {piece && (
                            <span className="text-gray-800 drop-shadow-sm">
                              {chessPieces[piece]}
                            </span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* AI Commentary Badge */}
                <div className="flex items-center justify-center space-x-2 bg-accent-500/20 rounded-full px-4 py-2 mb-4 border border-accent-500/40">
                  <Mic className="h-4 w-4 text-accent-300" />
                  <span className="text-accent-300 text-sm font-medium">AI Analysis Active</span>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>

                {/* Voice Command Demo */}
                <div className="bg-accent-500/10 rounded-xl p-4 border border-accent-500/30">
                  <p className="text-accent-300 text-sm mb-2 font-medium">Strategic Analysis:</p>
                  <p className="text-accent-200 font-semibold">"Move pawn to e4 - Opening advantage"</p>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-accent-500 rounded-full p-3 shadow-lg shadow-accent-500/50 animate-bounce">
                <Brain className="h-6 w-6 text-gray-900" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-accent-400 rounded-full p-3 shadow-lg shadow-accent-400/50 animate-pulse">
                <Zap className="h-6 w-6 text-gray-900" />
              </div>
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

export default Hero;