import React from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding2: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden mx-auto max-w-md bg-background-light dark:bg-background-dark">
      {/* Top Navigation */}
      <div className="flex items-center justify-between p-4 pt-12 pb-2 z-10">
        <button
          onClick={() => navigate(-1)}
          className="group flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-200 dark:focus:ring-slate-700"
        >
          <span className="material-symbols-outlined text-slate-800 dark:text-white transition-transform group-active:-translate-x-0.5" style={{ fontSize: '24px' }}>arrow_back_ios_new</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 -mt-10">
        {/* Illustration Container */}
        <div className="w-full aspect-square max-w-[340px] flex items-center justify-center mb-8 relative">
          {/* Decorative background blob */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-full scale-90 opacity-70 blur-2xl"></div>
          {/* Main Illustration */}
          <img
            alt="Freedom and joy illustration"
            className="relative z-10 w-full h-full object-contain drop-shadow-lg rounded-3xl"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_eo9DkXpp5d_-xdhlv8XS8Tq57gpvpwi5VQTqtGPd0TcDHkc9i-1lvsUyOfvUNAAIZ7rhy-uUJ0LNr4wqx1Zoiq1ucCU2JgMY_r4H8zV7KHHS2vAaTuJ7My_Gkl8SSCA4kEWqg2_0YhtEh-xagRiU6__HpPdbwCtPGq-Ek6fKBgafD6hUb7MSvR8dzrXpzqkaV5VY_PCVwfD4e4xJ0d52ZHxG3XvyPkdolDp7LQIR4JDtydT1V81OpHSccWw8wRT8r-RK_uJnHCk"
          />
        </div>

        {/* Page Indicators */}
        <div className="flex w-full flex-row items-center justify-center gap-3 py-6">
          <div className="h-2.5 w-2.5 rounded-full bg-slate-200 dark:bg-slate-700 transition-colors"></div>
          <div className="h-2.5 w-8 rounded-full bg-primary shadow-sm transition-all duration-300"></div> {/* Active */}
          <div className="h-2.5 w-2.5 rounded-full bg-slate-200 dark:bg-slate-700 transition-colors"></div>
        </div>

        {/* Text Content */}
        <div className="text-center space-y-4 max-w-xs">
          <h1 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-bold leading-[1.15]">
            Sem Prisão,<br/>Sem Pegadinha
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-[17px] font-normal leading-relaxed px-2">
            Pause ou cancele quando quiser. <br className="hidden sm:block"/>Sem multas, sem burocracia.
          </p>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="w-full p-6 pb-10 flex flex-col gap-4 bg-background-light dark:bg-background-dark z-10">
        <button
          onClick={() => navigate('/onboarding/3')}
          className="w-full bg-primary hover:bg-blue-600 active:bg-blue-700 text-white text-lg font-semibold h-14 rounded-2xl shadow-glow transition-all duration-200 flex items-center justify-center active:scale-[0.98]"
        >
          Próximo
        </button>
        <button
          onClick={() => navigate('/login')}
          className="w-full text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 text-base font-medium py-2 transition-colors"
        >
          Pular
        </button>
      </div>
    </div>
  );
};

export default Onboarding2;
