import React from 'react';
import { Users, Video, MessageCircle, Brain, Mic, TrendingUp } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Users,
      title: "Play with Friends in Private Rooms",
      description: "Create exclusive chess rooms and invite friends for private matches with custom settings.",
      gradient: "from-accent-600 to-accent-500"
    },
    {
      icon: Video,
      title: "Video Call While You Play",
      description: "See your opponent's reactions in real-time with integrated video calling during matches.",
      gradient: "from-accent-500 to-accent-400"
    },
    {
      icon: MessageCircle,
      title: "Real-Time Chat Support",
      description: "Communicate with your opponent through our built-in chat system with emoji support.",
      gradient: "from-accent-600 to-accent-500"
    },
    {
      icon: Brain,
      title: "AI-Powered Strategy Analysis",
      description: "Choose from Basic, Advanced Tactical, or Grandmaster analysis modes during your games.",
      gradient: "from-accent-500 to-accent-400"
    },
    {
      icon: Mic,
      title: "Voice Mode to Command Moves",
      description: "Control your pieces using voice commands - just say your move and watch it happen.",
      gradient: "from-accent-400 to-accent-300"
    },
    {
      icon: TrendingUp,
      title: "Move Quality Evaluation",
      description: "Get instant feedback on your moves from Brilliant to Blunder with detailed strategic explanations.",
      gradient: "from-accent-600 to-accent-500"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Intelligent Chess Features
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience strategic chess like never before with cutting-edge AI analysis 
            and premium features designed for serious players.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const FeatureIcon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gray-800/40 rounded-2xl p-8 shadow-lg hover:shadow-glow-md transition-all duration-300 hover:-translate-y-2 border border-accent-400/20 group"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.gradient} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <FeatureIcon className="h-6 w-6 text-gray-900" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent-300 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
                
                <div className="mt-6 flex items-center text-accent-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm">Learn more</span>
                  <svg className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;