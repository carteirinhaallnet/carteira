import React from 'react';
import { useNavigate } from 'react-router-dom';

const MyFavorites: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100 font-display flex justify-center min-h-screen transition-colors duration-300">
      {/* Mobile Container */}
      <div className="w-full max-w-[400px] bg-background-light dark:bg-background-dark h-auto min-h-screen relative shadow-2xl flex flex-col overflow-hidden">
        {/* Top App Bar */}
        <header className="bg-surface-light dark:bg-surface-slate px-4 py-4 sticky top-0 z-20 shadow-[0_1px_3px_rgba(0,0,0,0.05)] dark:shadow-none dark:border-b dark:border-gray-800">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-full text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="material-symbols-outlined">arrow_back_ios_new</span>
            </button>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">Meus Favoritos</h1>
            <div className="w-10"></div> {/* Spacer for centering title */}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto px-4 py-6 flex flex-col gap-4 text-left">
          {/* Quick Helper */}
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl flex items-start gap-3 border border-blue-100 dark:border-blue-800/50 mb-2">
            <span className="material-symbols-outlined text-primary text-xl mt-0.5 shrink-0">info</span>
            <p className="text-sm text-blue-900 dark:text-blue-100 leading-relaxed text-left">
              Toque no coração para remover um item da sua lista de favoritos.
            </p>
          </div>

          {/* List Item 1 */}
          <div
            onClick={() => navigate('/benefit-details/1')}
            className="group relative w-full h-[88px] cursor-pointer"
          >
            <div className="relative bg-surface-light dark:bg-surface-slate p-3 rounded-xl shadow-soft flex items-center gap-4 h-full w-full z-10 border border-transparent dark:border-gray-700">
              <div className="relative size-16 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAO9ahgQD9mhJXZ6wSTdqMOvWau2PMWW9e6Enpqv9ED05PSfNFFwWosl1h8LRqoH5NXe33j1rwGlzb59_2JENAtie4abzLHwAg1d0Usx5fS66PjyZYZ5868TEMiEXXZ7QDjORoyptVlus50ND32fKSvh-6bhsGv97Dg3zymj91UKCxvQZ321675IaN4XYjg1Nms04EZYrBeclxETqY-P7xbgGGM8r52aiY-bYWUDr6QY8VSCKw1hT5i7AyzSXkxmosbSJ1rPFPMd3k')" }}
                ></div>
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-center text-left">
                <h3 className="text-gray-900 dark:text-white font-semibold text-base truncate text-left">15% OFF em Remédios</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm truncate text-left">Drogasil • Válido até 30/12</p>
              </div>
              <button className="size-10 flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors shrink-0">
                <span className="material-symbols-outlined font-variation-settings-fill">favorite</span>
              </button>
            </div>
          </div>
        </main>

        {/* Bottom Action */}
        <div className="p-4 bg-surface-light dark:bg-surface-slate border-t border-gray-100 dark:border-gray-800">
          <button
            onClick={() => navigate('/benefits')}
            className="w-full h-12 bg-primary hover:bg-blue-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30 transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-xl">search</span>
            Explorar mais benefícios
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyFavorites;
