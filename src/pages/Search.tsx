import React from 'react';
import { useNavigate } from 'react-router-dom';

const Search: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased min-h-screen flex flex-col transition-colors duration-300">
      {/* Header Section */}
      <header className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-slate-900 dark:text-white"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight">Busca</h1>
          <div className="size-10"></div>
        </div>
        <div className="px-4 pb-2">
          <div className="relative flex items-center w-full">
            <div className="absolute left-3 text-primary pointer-events-none flex items-center justify-center">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              autoFocus
              className="w-full h-12 pl-11 pr-10 rounded-xl bg-gray-100 dark:bg-gray-800 border-2 border-primary text-slate-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-0 text-base font-medium transition-all"
              placeholder="Busque por parceiro ou categoria"
              type="text"
              defaultValue="farmácia"
            />
            <button className="absolute right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <span className="material-symbols-outlined text-[20px]">cancel</span>
            </button>
          </div>
        </div>
        <div className="flex gap-2 px-4 py-3 overflow-x-auto no-scrollbar items-center border-b border-gray-100 dark:border-gray-800">
          <button
            onClick={() => navigate('/advanced-filters')}
            className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-full text-sm font-semibold shrink-0 shadow-md shadow-primary/20 transition-all hover:bg-primary/90"
          >
            <span>Relevância</span>
            <span className="material-symbols-outlined text-[18px]">expand_more</span>
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-slate-700 dark:text-gray-300 rounded-full text-sm font-medium shrink-0 whitespace-nowrap active:scale-95 transition-transform hover:bg-gray-50 dark:hover:bg-gray-700">
            <span>Distância</span>
            <span className="material-symbols-outlined text-[18px]">expand_more</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 space-y-6 text-left">
        <section className="space-y-4 text-left">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider text-left">3 parceiros encontrados</h2>
          </div>
          {/* Card 1: Drogasil */}
          <div
            onClick={() => navigate('/benefit-details/1')}
            className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 flex gap-4 overflow-hidden hover:shadow-md transition-shadow cursor-pointer text-left"
          >
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-l-xl"></div>
            <div className="shrink-0 size-20 rounded-lg bg-white border border-gray-100 p-2 flex items-center justify-center shadow-sm">
              <div className="w-full h-full rounded bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center text-white font-bold text-lg">D</div>
            </div>
            <div className="flex-1 flex flex-col justify-between min-w-0 text-left">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white truncate text-left">Drogasil</h3>
                  <div className="flex items-center gap-1 text-xs font-medium text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-md whitespace-nowrap ml-2">
                    <span className="material-symbols-outlined text-[14px]">near_me</span>
                    0.5 km
                  </div>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate mt-0.5 text-left">Av. Paulista, 1000 - Bela Vista</p>
              </div>
              <div className="mt-3 flex items-center gap-2 flex-wrap text-left">
                <div className="inline-flex items-center gap-1.5 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-300 px-2.5 py-1 rounded-md">
                  <span className="material-symbols-outlined text-[16px] font-variation-settings-fill">sell</span>
                  <span className="text-xs font-bold">Até 30% OFF</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Search;
