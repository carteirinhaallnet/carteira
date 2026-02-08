import React from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding3: React.FC = () => {
  const navigate = useNavigate();

  return (
    <main className="flex-1 flex flex-col w-full max-w-md mx-auto h-full relative bg-background-light dark:bg-background-dark min-h-screen">
      {/* Illustration Section */}
      <div className="flex-1 flex items-center justify-center p-6 w-full relative">
        {/* Decorative background blob for "welcoming" feel */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden z-0">
          <div className="w-[120%] h-[60%] bg-primary/5 rounded-[100%] blur-3xl opacity-60"></div>
        </div>
        {/* Main Image */}
        <div className="relative z-10 w-full aspect-square max-h-[400px] flex items-center justify-center">
          <div
            className="w-full h-full bg-center bg-contain bg-no-repeat"
            role="img"
            aria-label="Piggy bank illustration with gold coins falling into it and a green rising graph arrow in the background showing financial growth"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD6u0HgWjQHHQr27W7L7C0XwyEmSD0VDyB0D9gQqH2LTa6zqFqZfPOQRQgqfnM1jjnPncZ3Zh6BcIYrYMZG9IWykU1BvZPezgHMEiPdEHGj5cwRU_ZeujO0ei4JNv0flP2r4o9MqWSkzjeUHXxDUNfcLh5KTeDFH_t1C69n_Fgq7Lf-W8Alm8sRvp_I4CDVkth8LpKni-MYNZHQA-EwhyXpg-v5XTMJihsN_ahJJj2F4Sm3vSpFS53YNBidbj7oLa4bnq46t5ZKKPg')" }}
          ></div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-col items-center w-full pb-8 pt-4 px-6 z-10 bg-background-light dark:bg-background-dark rounded-t-3xl shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.05)]">
        {/* Page Indicators */}
        <div className="flex flex-row items-center justify-center gap-3 py-4 mb-2">
          <div className="h-2.5 w-2.5 rounded-full bg-gray-200 dark:bg-gray-700"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-gray-200 dark:bg-gray-700"></div>
          {/* Active Indicator */}
          <div className="h-2.5 w-8 rounded-full bg-primary transition-all duration-300"></div>
        </div>

        {/* Typography */}
        <div className="text-center space-y-3 mb-8">
          <h1 className="text-[#101418] dark:text-white tracking-tight text-[32px] font-bold leading-[1.1]">
            Economia de Verdade
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-relaxed max-w-[320px] mx-auto">
            Acompanhe quanto você economiza todo mês. Cada centavo conta!
          </p>
        </div>

        {/* Actions */}
        <div className="w-full space-y-4">
          <button
            onClick={() => navigate('/login')}
            className="group w-full flex items-center justify-center rounded-xl h-14 px-6 bg-primary hover:bg-blue-600 active:bg-blue-700 text-white shadow-lg shadow-blue-500/30 transition-all duration-200 transform active:scale-[0.98]"
          >
            <span className="text-lg font-bold mr-2">Começar Agora</span>
            <span className="material-symbols-outlined text-[24px] group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>
          <button
            onClick={() => navigate('/login')}
            className="w-full py-2 text-primary dark:text-blue-400 text-base font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            Já tenho conta
          </button>
        </div>
        {/* Safe Area Spacer for iOS Home Indicator */}
        <div className="h-4"></div>
      </div>
    </main>
  );
};

export default Onboarding3;
