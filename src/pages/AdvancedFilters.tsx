import React from 'react';
import { useNavigate } from 'react-router-dom';

const AdvancedFilters: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-900/40 font-display flex items-end justify-center h-screen w-full overflow-hidden backdrop-blur-sm transition-colors duration-300">
      {/* Bottom Sheet Container */}
      <div className="relative w-full h-[80vh] md:max-w-md bg-background-light dark:bg-background-dark rounded-t-3xl shadow-2xl flex flex-col transform transition-transform duration-300 ease-out">
        {/* Drag Handle */}
        <div className="flex items-center justify-center pt-4 pb-2 flex-shrink-0">
          <div className="h-1.5 w-12 rounded-full bg-gray-300 dark:bg-gray-600"></div>
        </div>
        {/* Header */}
        <div className="px-6 pb-2 pt-1 flex items-center justify-between flex-shrink-0">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Filtros</h2>
          <button
            onClick={() => navigate(-1)}
            aria-label="Fechar filtros"
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-8 no-scrollbar text-left">
          {/* Categories Section */}
          <section className="text-left">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Categorias</h3>
              <span className="text-primary text-sm font-medium cursor-pointer">Ver todas</span>
            </div>
            <div className="flex flex-wrap gap-3 text-left">
              <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl shadow-sm shadow-primary/30 transition-all hover:brightness-110">
                <span className="material-symbols-outlined text-[20px]">pill</span>
                <span className="text-sm font-semibold">Saúde</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl transition-all hover:bg-gray-50 dark:hover:bg-gray-800">
                <span className="material-symbols-outlined text-[20px]">restaurant</span>
                <span className="text-sm font-medium text-left">Alimentação</span>
              </button>
            </div>
          </section>

          {/* Distance Slider Section */}
          <section className="text-left">
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Distância máxima</h3>
              <div className="bg-primary/10 px-3 py-1 rounded-lg text-left">
                <span className="text-primary font-bold text-base">25 km</span>
              </div>
            </div>
            <div className="relative w-full h-8 flex items-center">
              <input className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer" max="50" min="0" type="range" defaultValue="25"/>
            </div>
            <div className="flex justify-between mt-1 text-left">
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">0 km</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">50 km</span>
            </div>
          </section>

          {/* Discount Section */}
          <section className="text-left">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left">Desconto mínimo</h3>
            <div className="grid grid-cols-4 gap-3 text-left">
              {[5, 10, 20, 50].map((val) => (
                <button
                  key={val}
                  className={`flex flex-col items-center justify-center h-14 rounded-xl font-semibold transition-all ${val === 10 ? 'bg-primary/10 border-2 border-primary text-primary font-bold shadow-sm' : 'bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary'}`}
                >
                  {val}%
                </button>
              ))}
            </div>
          </section>
        </div>
        {/* Sticky Footer */}
        <div className="border-t border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-background-dark pb-8 md:pb-6 rounded-b-none flex items-center gap-4 flex-shrink-0 z-10">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-500 dark:text-gray-400 font-semibold px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors w-1/3"
          >
            Limpar
          </button>
          <button
            onClick={() => navigate(-1)}
            className="flex-1 bg-primary hover:bg-blue-600 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-500/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <span>Aplicar</span>
            <span className="bg-white/20 text-white text-xs py-0.5 px-2 rounded-full font-medium">124</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdvancedFilters;
