import React from 'react';
import { useNavigate } from 'react-router-dom';

const ManageDependents: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display selection:bg-primary-green/30 transition-colors duration-300">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center p-2 rounded-full text-gray-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
          Dependentes <span className="text-gray-500 dark:text-gray-400 font-medium text-base ml-1">(3/5)</span>
        </h1>
        <button
          onClick={() => navigate('/settings')}
          className="flex items-center justify-center p-2 rounded-full text-gray-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined">settings</span>
        </button>
      </header>

      {/* Usage Indicator */}
      <div className="px-6 py-2">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-1 overflow-hidden">
          <div className="bg-primary-green h-1.5 rounded-full" style={{ width: '60%' }}></div>
        </div>
        <p className="text-xs text-center text-gray-500 dark:text-gray-400">Você pode adicionar mais 2 pessoas</p>
      </div>

      {/* Main Content: List of Dependents */}
      <main className="flex-1 flex flex-col gap-4 p-4 pb-24">
        {/* Card 1 */}
        <div
          onClick={() => navigate('/edit-dependent/1')}
          className="group relative flex items-center gap-4 p-4 rounded-2xl bg-surface-light dark:bg-surface-green shadow-sm border border-transparent dark:border-white/5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          <div className="relative shrink-0">
            <div
              className="h-14 w-14 rounded-full bg-gray-200 bg-cover bg-center ring-2 ring-white dark:ring-white/10"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBVqBpLsvwdpoXubvh6UuJsWilLycaRsqtPdDBWdb5EuXZcjf91Nmh8as8fIxSFbHtxNIrNVZbq_SUUKoeTa6Bqg2mRmLC5kNrF2RgSevRnNxSmaJpXHt8sBbuZllnxYxzKw5vMTT-8LLOTJ4XyMDDS7difSxPsxuAbDRk-eM5fK94b-irmbEO7pf1QSRdNFM0T_bfJij0dDVPisYWc8_zD3SNDC6PtzoHqjc-EF4G3PZc1y2JTaC9tL48zD4m-D8fzS3MV-gJgFoA')" }}
            ></div>
            <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-surface-light dark:bg-surface-green ring-2 ring-white dark:ring-[#162e1e]">
              <div className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse"></div>
            </div>
          </div>
          <div className="flex flex-col flex-1 min-w-0 text-left">
            <div className="flex items-center gap-2 mb-0.5">
              <h3 className="text-base font-bold text-gray-900 dark:text-white truncate text-left">Maria Silva</h3>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                Esposa
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-green-700 dark:text-green-400 font-medium">
              <span className="material-symbols-outlined text-[16px] font-variation-settings-fill">check_circle</span>
              <span>Tem acesso próprio</span>
            </div>
          </div>
          <button className="shrink-0 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>

        {/* Card 2 */}
        <div
          onClick={() => navigate('/edit-dependent/2')}
          className="group relative flex items-center gap-4 p-4 rounded-2xl bg-surface-light dark:bg-surface-green shadow-sm border border-transparent dark:border-white/5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          <div className="relative shrink-0">
            <div
              className="h-14 w-14 rounded-full bg-gray-200 bg-cover bg-center ring-2 ring-white dark:ring-white/10"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCtOu71nIQKu8VxKPBq85cw1wNY9Zlbjf6PjqPwfN4aSfXdKasAAvgUgXyFWbYayMuUYH3DWemQpmTsaY95iGKiW3pH_MauFbniq_10_w7NtPs9KfltfYwtu8tORDOV4-qzIBFtLJQtLzRmx2WCl9xJXxjH3U2J8fWamlHArlsJxlbDjgtWIMaSa6s3iRNCk11_t3Pa_dM5BChhYIu43Euro2FKPhzY8CpZ_zayyNiRAK-EHhlhBPfwUEb0JMknQ2W0P_c0vdQT12E')" }}
            ></div>
          </div>
          <div className="flex flex-col flex-1 min-w-0 text-left">
            <div className="flex items-center gap-2 mb-0.5">
              <h3 className="text-base font-bold text-gray-900 dark:text-white truncate text-left">Joãozinho Silva</h3>
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300">
                Filho
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
              <span className="material-symbols-outlined text-[16px] text-gray-400">lock</span>
              <span>Sem acesso</span>
            </div>
          </div>
          <button className="shrink-0 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </main>

      {/* Floating Action Button Area */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-8 pb-6">
        <button
          onClick={() => navigate('/add-dependent')}
          className="w-full h-14 bg-primary-green hover:bg-[#10c84d] active:scale-[0.98] transition-all rounded-xl shadow-lg shadow-primary-green/20 flex items-center justify-center gap-2 text-[#111813] font-bold text-lg leading-normal"
        >
          <span className="material-symbols-outlined">add</span>
          Adicionar Dependente
        </button>
      </div>
    </div>
  );
};

export default ManageDependents;
