import React from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding1: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark max-w-md mx-auto shadow-2xl">
      {/* Illustration Section (Approx Top 60%) */}
      <div className="flex-1 flex items-center justify-center w-full px-6 pt-10 pb-4 relative">
        {/* Decorative circle behind illustration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square rounded-full bg-primary/5 dark:bg-primary/10 -z-0"></div>
        <div
          className="w-full h-full bg-contain bg-center bg-no-repeat relative z-10"
          role="img"
          aria-label="Illustration of a happy family protected inside a blue circle shield"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDD4MW5bw0bXcQUKLZhBJffQCDwBQYQlDNLtT2YNaQcWz26GBSzvlO-DxSE1yY6IwIhJc75tuswLgDR6zaQhjaCKuxwSSIN2Kmppyias3LpOvWhZwyFrPQ9WthhhVADxcXgQFlAdkgkOGkP5gMiph-rmcDO6yMlShmaOeg-ryPq3IXfgAgLNdzOTaaygnqcnmaSdJLyfGx43nKr4crP5G7BOTQ45In-yiaOj5yFK0y7b86TlDoKb6XLuNfqf5UYtwKTZtZfcx_-BnM')" }}
        ></div>
      </div>

      {/* Content Section */}
      <div className="flex w-full flex-col items-center bg-background-light dark:bg-background-dark px-6 pb-10 pt-2 z-10">
        {/* Page Indicator */}
        <div className="flex flex-row items-center justify-center gap-2 py-4 mb-2">
          <div className="h-2.5 w-8 rounded-full bg-primary transition-all duration-300"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-gray-200 dark:bg-gray-700"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-gray-200 dark:bg-gray-700"></div>
        </div>

        {/* Typography */}
        <div className="text-center mb-8">
          <h1 className="text-[#101418] dark:text-white tracking-tight text-[32px] font-bold leading-[1.1] mb-4">
            Proteção em 360°
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-relaxed px-2">
            Saúde, educação, jurídico e lazer. Tudo para sua família em um só lugar.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col w-full gap-4 items-center">
          <button
            onClick={() => navigate('/onboarding/2')}
            className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-5 bg-primary text-white text-lg font-bold leading-normal tracking-wide shadow-lg shadow-primary/20 hover:bg-blue-600 transition-colors active:scale-[0.98]"
          >
            <span className="truncate">Próximo</span>
          </button>
          <button
            onClick={() => navigate('/login')}
            className="text-gray-400 dark:text-gray-500 text-sm font-medium hover:text-primary dark:hover:text-primary transition-colors py-2"
          >
            Pular
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding1;
