import React from 'react';
import { useNavigate } from 'react-router-dom';

const BenefitsList: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-white dark:bg-background-dark shadow-xl transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-20 flex items-center justify-between bg-white dark:bg-surface-dark p-4 pb-2 border-b border-gray-100 dark:border-gray-800">
        <button
          onClick={() => navigate(-1)}
          aria-label="Voltar"
          className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-text-main-light dark:text-white"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h2 className="text-text-main-light dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">
          Benefícios Círculo
        </h2>
      </header>

      {/* Search Area */}
      <div className="px-4 py-3 bg-white dark:bg-surface-dark">
        <label className="relative flex w-full items-center">
          <span className="absolute left-4 text-text-sub-light">
            <span className="material-symbols-outlined text-xl">search</span>
          </span>
          <input
            onClick={() => navigate('/search')}
            className="h-12 w-full rounded-lg bg-background-light dark:bg-gray-800 text-text-main-light dark:text-white placeholder:text-text-sub-light pl-11 pr-4 text-base focus:outline-none focus:ring-2 focus:ring-primary/50 border-none transition-shadow"
            placeholder="O que você procura hoje?"
            type="text"
            readOnly
          />
        </label>
      </div>

      {/* Category Chips */}
      <div className="flex gap-3 px-4 py-2 pb-4 overflow-x-auto no-scrollbar bg-white dark:bg-surface-dark border-b border-gray-100 dark:border-gray-800">
        {/* Active Chip */}
        <button className="flex h-9 min-w-fit items-center justify-center rounded-full bg-primary px-5 transition-transform active:scale-95">
          <p className="text-white text-sm font-semibold">Todos</p>
        </button>
        {/* Inactive Chips */}
        {['Saúde', 'Farmácia', 'Lazer', 'Educação'].map((cat) => (
          <button key={cat} className="flex h-9 min-w-fit items-center justify-center rounded-full bg-background-light dark:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 px-5 transition-all active:scale-95">
            <p className="text-text-main-light dark:text-white text-sm font-medium">{cat}</p>
          </button>
        ))}
      </div>

      {/* Content List */}
      <main className="flex-1 flex flex-col gap-4 p-4 pb-24 bg-background-light dark:bg-background-dark">
        {/* Card 1 */}
        <article
          onClick={() => navigate('/benefit-details/1')}
          className="flex flex-col gap-3 rounded-lg bg-white dark:bg-surface-dark p-4 shadow-soft hover:shadow-md transition-shadow cursor-pointer text-left"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gray-100 dark:border-gray-700 bg-white">
                <img
                  alt="Logo Droga Raia"
                  className="h-full w-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEKog5c6PBf7Zi4XtrksXAkGk5kU_Eow9WBIyFn_JcWwvC9M1WGBDEQO4YWAzx4j6oQKYUZI3O9LgiuToQ58tCy_eqstY8Oio02_Jw0nBNCQftlrU-0mDsMooMy7nAcdNKm3qqotcJUpH4viqqqWiQB-TRhv5zPvQoxBCRcbuzhOu4aKiCGdeAS8vqvC0380BxV6sEqCkDbOCwyXkvxbLqL1HEBWfpNnuRU12Nn_b0IFUC64Wumd3g5bONwRuIlwRt4IuUNirbCu4"
                />
              </div>
              <div className="flex flex-col text-left">
                <h3 className="text-text-main-light dark:text-white text-base font-bold leading-tight text-left">Droga Raia</h3>
                <p className="text-text-sub-light text-sm mt-0.5">Farmácia • 2.5 km</p>
              </div>
            </div>
            {/* Badge */}
            <div className="shrink-0 rounded-full bg-green-50 dark:bg-green-900/30 px-3 py-1">
              <p className="text-green-600 dark:text-green-400 text-xs font-bold uppercase tracking-wide">Até 40% OFF</p>
            </div>
          </div>
          <div className="mt-1 h-px w-full bg-gray-100 dark:bg-gray-800"></div>
          <div className="flex items-center gap-1 text-text-sub-light text-xs">
            <span className="material-symbols-outlined text-sm">medication</span>
            <span>Remédios Genéricos e Perfumaria</span>
          </div>
        </article>

        {/* Card 2 */}
        <article
          onClick={() => navigate('/benefit-details/2')}
          className="flex flex-col gap-3 rounded-lg bg-white dark:bg-surface-dark p-4 shadow-soft hover:shadow-md transition-shadow cursor-pointer text-left"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-gray-100 dark:border-gray-700 bg-black">
                <img
                  alt="Cinemark Logo"
                  className="h-full w-full object-cover opacity-90"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9_GTCRNoU1OECi6FuALbEYdSG5rVeXX2ScjEPNI44PPJZ8rRcfF3KGpV98o5rTO670vefTREIbOc_x1SE_jIUosG7iWFv2j0lxBtxq_krzdCduFMWSykpI3EByZ7AMeXmnzomwvT5OcqyFE9vLJ_jiixBWtMUmkUp0kbTHTkZdo7fnm_6daedd02i7HOHAtzRYJ9l40VotPG7MIdIJw-RO2LD6O1J3zcxWaiZAqSeteswkERecCyMP41_NecV8x-qdeqiXToAR4frU"
                />
              </div>
              <div className="flex flex-col text-left">
                <h3 className="text-text-main-light dark:text-white text-base font-bold leading-tight text-left">Cinemark</h3>
                <p className="text-text-sub-light text-sm mt-0.5">Lazer • 5.0 km</p>
              </div>
            </div>
            <div className="shrink-0 rounded-full bg-green-50 dark:bg-green-900/30 px-3 py-1">
              <p className="text-green-600 dark:text-green-400 text-xs font-bold uppercase tracking-wide">50% OFF</p>
            </div>
          </div>
          <div className="mt-1 h-px w-full bg-gray-100 dark:bg-gray-800"></div>
          <div className="flex items-center gap-1 text-text-sub-light text-xs">
            <span className="material-symbols-outlined text-sm">movie</span>
            <span>Ingressos 2D e Pipoca Pequena</span>
          </div>
        </article>
      </main>

      {/* FAB */}
      <button
        onClick={() => navigate('/partners-map')}
        className="fixed bottom-24 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-floating transition-transform hover:scale-105 active:scale-95 focus:outline-none"
      >
        <span className="material-symbols-outlined text-2xl">map</span>
      </button>

      {/* Bottom Nav */}
      <nav className="sticky bottom-0 z-20 flex w-full items-center justify-around border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-dark pb-6 pt-3">
        <div onClick={() => navigate('/home')} className="flex flex-col items-center gap-1 text-text-sub-light hover:text-primary cursor-pointer">
          <span className="material-symbols-outlined text-2xl">home</span>
          <span className="text-[10px] font-medium">Início</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-primary cursor-pointer">
          <span className="material-symbols-outlined text-2xl font-variation-settings-fill">loyalty</span>
          <span className="text-[10px] font-medium">Benefícios</span>
        </div>
        <div onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 text-text-sub-light hover:text-primary cursor-pointer">
          <span className="material-symbols-outlined text-2xl">person</span>
          <span className="text-[10px] font-medium">Perfil</span>
        </div>
      </nav>
    </div>
  );
};

export default BenefitsList;
