import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashScreen: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="relative flex h-screen w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-br from-[#0066FF] to-[#8B5CF6]">
      {/* Abstract Background Shape for Depth (Subtle) */}
      <div className="absolute top-0 left-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 translate-x-1/3 translate-y-1/3 rounded-full bg-[#8B5CF6] mix-blend-multiply opacity-20 blur-3xl pointer-events-none"></div>

      {/* Spacer to push content to visual center */}
      <div className="flex-1"></div>

      {/* Central Brand Identity */}
      <div className="flex flex-col items-center gap-6 z-10 transform translate-y-4">
        {/* Logo: White SVG Circle */}
        <div className="relative flex items-center justify-center">
          <svg className="drop-shadow-lg" fill="none" height="100" viewBox="0 0 100 100" width="100" xmlns="http://www.w3.org/2000/svg">
            {/* Outer ring */}
            <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="6"></circle>
            {/* Inner dot representing 'protection/core' */}
            <circle cx="50" cy="50" fill="white" r="12"></circle>
            {/* Connecting lines implying 'unity/connection' */}
            <path d="M50 20L50 32" stroke="white" strokeLinecap="round" strokeWidth="4"></path>
            <path d="M50 80L50 68" stroke="white" strokeLinecap="round" strokeWidth="4"></path>
            <path d="M80 50L68 50" stroke="white" strokeLinecap="round" strokeWidth="4"></path>
            <path d="M20 50L32 50" stroke="white" strokeLinecap="round" strokeWidth="4"></path>
          </svg>
        </div>
        {/* Tagline */}
        <h1 className="font-display text-white text-[16px] font-medium tracking-wide text-center leading-normal drop-shadow-md">
          Sua vida protegida
        </h1>
      </div>

      {/* Spacer */}
      <div className="flex-1"></div>

      {/* Footer Elements: Loader & Version */}
      <div className="flex flex-col items-center gap-4 pb-12 z-10">
        {/* Loading Spinner */}
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-white/20 border-t-white"></div>
        {/* Version Text */}
        <p className="font-display text-white/80 text-xs font-normal">
          v1.0.0
        </p>
      </div>
    </main>
  );
};

export default SplashScreen;
