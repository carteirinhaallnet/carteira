import React from 'react';
import { useNavigate } from 'react-router-dom';

const PartnersMap: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light h-screen w-screen overflow-hidden selection:bg-primary selection:text-white transition-colors duration-300">
      <div className="relative h-full w-full flex flex-col">
        {/* Map Background Layer */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhfFxNGF2Sm4FD9bveHhYXL-zkUist-Ii8lKaWWIUXhEkV0mfNw1SjKw6q_3IXd3R8cKCOfzyRnGOEMmnCuGzhUhuOXVSVEfCuWk4yc09D2gshWGlXFgODvCrZL7h_CWtLUfIWKE_BEBP-Mh4hrHrUdOS_85vmaBF23PWmRNC-lu5VSHDm04EQXJXRh2FgrgN5GeCLkZmNVeYFxqVEW9Dsev9g_UqzGe8_b60JqRZVyIWjjp7HRjhB1U78fkJvJfwhBdYMorvbdu8')" }}
        >
          <div className="absolute inset-0 bg-white/10 pointer-events-none"></div>
          {/* Map Pins */}
          <button className="absolute top-[35%] left-[20%] group transform hover:scale-110 transition-transform duration-200">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-primary shadow-lg z-10 text-white">
              <span className="material-symbols-outlined text-[24px]">medication</span>
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-primary"></div>
          </button>
          <div className="absolute top-[55%] left-[45%] flex items-center justify-center">
            <div className="h-4 w-4 rounded-full bg-primary border-2 border-white shadow-sm ring-4 ring-primary/20"></div>
          </div>
        </div>

        {/* Top Floating Controls */}
        <div className="absolute top-0 left-0 right-0 z-10 px-4 pt-12 pb-4 flex flex-col items-center gap-4 pointer-events-none">
          <button
            onClick={() => navigate(-1)}
            className="pointer-events-auto absolute left-4 top-12 bg-white rounded-full p-2 shadow-float text-text-main-light"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <button className="pointer-events-auto flex items-center gap-2 bg-white text-primary px-5 py-2.5 rounded-full shadow-float hover:bg-gray-50 transition-colors active:scale-95">
            <span className="material-symbols-outlined text-[20px]">search</span>
            <span className="text-sm font-semibold">Buscar nesta área</span>
          </button>
        </div>

        {/* Right Side Controls */}
        <div className="absolute top-1/2 -translate-y-1/2 right-4 z-10 flex flex-col gap-3 pointer-events-auto">
          <div className="flex flex-col bg-white rounded-lg shadow-float divide-y divide-gray-100">
            <button className="p-2.5 hover:bg-gray-50 active:bg-gray-100 text-text-main-light rounded-t-lg">
              <span className="material-symbols-outlined block">add</span>
            </button>
            <button className="p-2.5 hover:bg-gray-50 active:bg-gray-100 text-text-main-light rounded-b-lg">
              <span className="material-symbols-outlined block">remove</span>
            </button>
          </div>
          <button className="bg-white p-2.5 rounded-lg shadow-float hover:bg-gray-50 active:bg-gray-100 text-primary">
            <span className="material-symbols-outlined block font-variation-settings-fill">my_location</span>
          </button>
        </div>

        {/* Bottom Sheet */}
        <div className="absolute bottom-0 left-0 right-0 z-20 flex flex-col justify-end max-h-[85vh]">
          <div className="pb-4 px-4 overflow-x-auto no-scrollbar w-full flex gap-3 pointer-events-auto">
            <button className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-full shadow-sm text-sm font-medium border border-primary transition-all">
              <span className="material-symbols-outlined text-[18px]">grid_view</span>
              Todos
            </button>
            <button className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-white text-text-main-light rounded-full shadow-sm text-sm font-medium border border-transparent hover:bg-gray-50 transition-all">
              <span className="material-symbols-outlined text-[18px]">medication</span>
              Saúde
            </button>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark rounded-t-3xl shadow-sheet w-full flex flex-col pointer-events-auto transition-transform duration-300">
            <div className="w-full flex justify-center pt-3 pb-2">
              <div className="w-10 h-1.5 bg-gray-300 rounded-full"></div>
            </div>
            <div className="px-5 pb-4 border-b border-gray-100 dark:border-gray-800 text-left">
              <h2 className="text-xl font-bold text-text-main-light dark:text-white text-left">Parceiros Próximos</h2>
              <p className="text-sm text-text-sub-light mt-0.5 text-left">12 estabelecimentos encontrados</p>
            </div>
            <div className="flex-1 overflow-y-auto max-h-[40vh] px-4 pb-8 pt-2 text-left">
              <div
                onClick={() => navigate('/benefit-details/1')}
                className="group bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-3 flex items-center gap-4 shadow-sm active:scale-[0.99] transition-transform cursor-pointer text-left"
              >
                <div className="relative w-16 h-16 rounded-lg bg-red-50 flex-shrink-0 overflow-hidden border border-gray-100">
                  <img alt="Drogasil" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj5ld5HG-73lHo-kS3yTwFo2NTEYpmGHnRXxwNiYoMozvaPV4J7Dst4UKrUTIxGy8AQNQL98X2hKxhYRulQBwatrl3P0TJ7t84O7n-P9ryzzYfi-DdDRdQTQDWvRbtwsmb5QwgMSamE_Ulbi_D5vrRoU4TuH3XhUmXyufs8isrbC5BrLhlDMlxJedhCorB4cshvLiuyY9b9DEuTchAViIL0E1q16m0jGvWlpmrMRp79xNTseLTta_DSG04GyK389Ejs1CvTAOO_pQ"/>
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex justify-between items-start mb-1 text-left">
                    <h3 className="font-bold text-text-main-light dark:text-white truncate pr-2 text-left text-left">Drogasil</h3>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 whitespace-nowrap">15% OFF</span>
                  </div>
                  <p className="text-xs text-text-sub-light truncate text-left">Medicamentos genéricos</p>
                  <div className="flex items-center gap-3 mt-1.5 text-left">
                    <span className="flex items-center gap-1 text-xs text-text-sub-light font-medium text-left">
                      <span className="material-symbols-outlined text-[14px]">near_me</span>
                      0.5 km
                    </span>
                    <span className="text-xs text-green-600 dark:text-green-400 font-medium text-left">Aberto agora</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnersMap;
