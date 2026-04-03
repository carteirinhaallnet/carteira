import React from 'react';
import { useNavigate } from 'react-router-dom';

const SavedCards: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#111813] dark:text-gray-100 overflow-x-hidden min-h-screen flex flex-col antialiased transition-colors duration-300">
      {/* Top App Bar */}
      <header className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark sticky top-0 z-10 shadow-sm dark:border-b dark:border-gray-800 transition-colors">
        <button onClick={() => navigate(-1)} aria-label="Voltar" className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-[#111813] dark:text-white group">
          <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold text-[#111813] dark:text-white flex-1 text-center pr-10">Pagamento</h2>
      </header>

      <main className="flex-1 flex flex-col p-4 gap-6 pb-32 text-left">
        {/* Main Card Section */}
        <div className="relative w-full aspect-[1.6/1] rounded-xl overflow-hidden shadow-xl shadow-[#13ec5b]/10 group transition-transform hover:scale-[1.02] duration-300 text-left">
          <div className="absolute inset-0 bg-gradient-to-br from-[#102216] via-[#153322] to-[#0c4a24] dark:from-[#050f08] dark:to-[#0a3015] z-0"></div>
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#13ec5b]/20 rounded-full blur-3xl"></div>

          <div className="relative z-10 h-full flex flex-col justify-between p-6 text-white text-left">
            <div className="flex justify-between items-start text-left">
              <div className="w-10 h-7 rounded bg-gradient-to-br from-yellow-200/80 to-yellow-500/80 backdrop-blur-sm border border-yellow-300/30"></div>
              <span className="bg-[#13ec5b]/20 text-[#13ec5b] text-[10px] font-bold px-2 py-1 rounded-full border border-[#13ec5b]/30 backdrop-blur-md uppercase tracking-wider">Principal</span>
            </div>
            <div className="flex flex-col gap-1 mt-auto mb-4 text-left">
              <span className="text-xs text-gray-400 font-medium tracking-wider text-left">Número do Cartão</span>
              <p className="text-2xl font-bold tracking-widest text-white drop-shadow-sm font-mono text-left">•••• 4242</p>
            </div>
            <div className="flex justify-between items-end border-t border-white/10 pt-3 text-left">
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-gray-300 uppercase tracking-widest mb-0.5 text-left">Validade</span>
                <span className="text-sm font-semibold tracking-wide text-left">12/28</span>
              </div>
              <div className="flex items-center gap-1 text-left">
                <div className="h-6 w-6 rounded-full bg-red-500/90 mix-blend-screen"></div>
                <div className="h-6 w-6 rounded-full bg-yellow-500/90 mix-blend-screen -ml-3"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Other Cards List */}
        <section className="flex flex-col gap-3 text-left">
          <h3 className="text-[#111813] dark:text-white text-lg font-bold px-1 text-left">Outros cartões</h3>
          <div className="group flex items-center justify-between p-4 bg-surface-light dark:bg-surface-forest rounded-xl border border-transparent dark:border-gray-800 shadow-sm hover:shadow-md transition-all text-left">
            <div className="flex items-center gap-4 text-left">
              <div className="h-10 w-14 bg-white rounded border border-gray-100 dark:border-gray-700 flex items-center justify-center p-1 shrink-0 text-center">
                <span className="text-blue-800 font-bold italic text-lg tracking-tighter">VISA</span>
              </div>
              <div className="flex flex-col text-left">
                <p className="text-[#111813] dark:text-white font-semibold text-base leading-tight text-left">Visa final 8899</p>
                <p className="text-[#61896f] dark:text-gray-400 text-sm mt-0.5 text-left">Expira em 05/26</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-12 z-20 transition-colors duration-300">
        <button
          onClick={() => navigate('/credit-card-payment')}
          className="w-full bg-[#13ec5b] hover:bg-[#0fdc53] active:scale-[0.98] text-[#102216] font-bold text-base py-4 rounded-xl shadow-lg shadow-[#13ec5b]/25 transition-all flex items-center justify-center gap-2.5"
        >
          <span className="material-symbols-outlined">add_card</span>
          Adicionar Novo Cartão
        </button>
      </div>
    </div>
  );
};

export default SavedCards;
