import React from 'react';
import { useNavigate } from 'react-router-dom';

const GiveRating: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#101418] dark:text-white antialiased flex flex-col h-screen overflow-hidden transition-colors duration-300">
      <header className="flex items-center justify-between p-4 bg-white dark:bg-background-dark/50 dark:backdrop-blur-md sticky top-0 z-20 shrink-0">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center size-10 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-white transition-colors"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">Dar Avaliação</h2>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar w-full max-w-md mx-auto px-5 pb-32 text-left">
        <div className="flex flex-col items-center pt-6 pb-4 text-center">
          <div className="relative group text-center">
            <div
              className="size-28 rounded-full bg-center bg-cover border-[3px] border-white dark:border-background-dark shadow-md"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAI3zkPZ6RIFt8kbRMzbSHNuWJNWbBC43WCzFWA32oQ1vCwdR63SYdrvNVM4YZsYXlr-vZ8Bm6D0CP_pT_NiR593fkJgn9ORxm4_OABHtlP5PTGIq70NV2PPI_CwIPEA3Wpi_8RHQjXryt_awQWp5rI51Iq1eVyQrVdIt-GMU8p_hcv01v1CIXune5sV71nNtm3QxgpZbAQYCHZaH0e_DLu5F43LLPa4kVnq2L_aARm0EsPEb2tbUR3LlIJz-1YmGFSLMPSds61DGE')" }}
            ></div>
          </div>
          <div className="flex flex-col items-center mt-4 text-center">
            <h1 className="text-xl font-bold text-center text-slate-900 dark:text-white">Padaria do João</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-normal mt-1 text-center">Como foi sua experiência?</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 mt-4 mb-8 text-center">
          <div className="flex items-center gap-3 text-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <button key={star} className="text-primary hover:scale-110 active:scale-90 transition-transform focus:outline-none text-center">
                <span className="material-symbols-outlined font-variation-settings-fill text-[44px]">star</span>
              </button>
            ))}
          </div>
          <p className="text-primary text-lg font-bold tracking-tight mt-1 animate-pulse text-center">Excelente</p>
        </div>

        <div className="flex flex-col gap-5 text-left">
          <div className="relative text-left">
            <textarea className="w-full min-h-[160px] p-4 rounded-xl border-0 bg-white dark:bg-white/5 shadow-sm ring-1 ring-inset ring-slate-200 dark:ring-white/10 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-primary text-base leading-relaxed resize-none transition-shadow text-left" placeholder="Conte o que você achou do atendimento, produtos ou ambiente..."></textarea>
          </div>
          <button className="group flex items-center justify-center gap-3 w-full py-3.5 px-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 bg-transparent hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full">
              <span className="material-symbols-outlined text-slate-500">add_a_photo</span>
            </div>
            <span className="text-slate-600 dark:text-slate-300 font-medium text-sm">Adicionar foto do produto</span>
          </button>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white/80 dark:bg-background-dark/90 backdrop-blur-md border-t border-slate-100 dark:border-white/5 z-30">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/home')}
            className="w-full bg-primary text-white text-lg font-bold py-4 rounded-xl shadow-lg shadow-primary/25 hover:bg-blue-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <span>Enviar Avaliação</span>
            <span className="material-symbols-outlined text-[20px]">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GiveRating;
