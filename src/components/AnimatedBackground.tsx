import React from 'react';

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/90 to-background">
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-pink/20 rounded-full blur-3xl animate-[float_6s_ease-in-out_infinite]" />
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-neon-blue/20 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite_reverse]" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-neon-purple/20 rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite]" />
        <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-neon-cyan/20 rounded-full blur-3xl animate-[float_7s_ease-in-out_infinite_reverse]" />
        
        {/* Moving particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-neon-cyan rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `particleFloat ${5 + Math.random() * 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
        
        {/* Glowing lines */}
        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="line1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--neon-cyan))" stopOpacity="0" />
              <stop offset="50%" stopColor="hsl(var(--neon-cyan))" stopOpacity="0.8" />
              <stop offset="100%" stopColor="hsl(var(--neon-cyan))" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="line2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--neon-purple))" stopOpacity="0" />
              <stop offset="50%" stopColor="hsl(var(--neon-purple))" stopOpacity="0.6" />
              <stop offset="100%" stopColor="hsl(var(--neon-purple))" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="line3" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="hsl(var(--neon-pink))" stopOpacity="0" />
              <stop offset="50%" stopColor="hsl(var(--neon-pink))" stopOpacity="0.7" />
              <stop offset="100%" stopColor="hsl(var(--neon-pink))" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Animated diagonal lines */}
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="url(#line1)" strokeWidth="2" className="animate-[lineGlow_4s_ease-in-out_infinite]" />
          <line x1="100%" y1="0" x2="0" y2="100%" stroke="url(#line2)" strokeWidth="2" className="animate-[lineGlow_6s_ease-in-out_infinite_reverse]" />
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="url(#line3)" strokeWidth="1" className="animate-[lineGlow_8s_ease-in-out_infinite]" />
        </svg>
        
        {/* Pulsing grid overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(hsl(var(--neon-cyan) / 0.3) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--neon-cyan) / 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'gridPulse 4s ease-in-out infinite'
          }} />
        </div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 right-1/6 w-6 h-6 border-2 border-neon-blue rotate-45 animate-[shapeFloat_5s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/3 left-1/6 w-4 h-4 bg-neon-pink/60 rotate-12 animate-[shapeFloat_7s_ease-in-out_infinite_reverse]" />
        <div className="absolute top-2/3 right-1/3 w-3 h-3 border border-neon-purple rounded-full animate-[shapeFloat_6s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/4 right-1/5 w-5 h-1 bg-neon-cyan/80 animate-[shapeFloat_8s_ease-in-out_infinite_reverse]" />
      </div>
    </div>
  );
};

export default AnimatedBackground;