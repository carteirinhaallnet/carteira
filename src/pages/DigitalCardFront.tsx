import React from 'react';
import { useNavigate } from 'react-router-dom';

const DigitalCardFront: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col antialiased selection:bg-primary selection:text-white overflow-x-hidden transition-colors duration-300">
      {/* Top Navigation */}
      <header className="flex items-center justify-between px-4 py-4 pt-6 md:pt-8 bg-transparent z-10">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center w-10 h-10 rounded-full text-slate-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Carteirinha Digital</h1>
        <button
          onClick={() => navigate('/dependent-selector')}
          className="flex items-center justify-center w-10 h-10 rounded-full text-slate-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined">groups</span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-24 w-full max-w-md mx-auto relative">
        {/* Ambient Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-bright-blue/20 blur-[100px] rounded-full pointer-events-none"></div>

        {/* Digital Card (Front) */}
        <div className="group relative w-full aspect-[1.58/1] bg-gradient-to-br from-primary-bright-blue to-primary-dark rounded-2xl shadow-card p-6 text-white overflow-hidden flex flex-col justify-between transform transition-transform duration-500 hover:scale-[1.02]">
          <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -ml-12 -mb-12 w-32 h-32 bg-blue-400/20 rounded-full blur-xl"></div>

          <div className="relative z-10 flex justify-between items-start">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/10">
                <span className="material-symbols-outlined text-lg">all_inclusive</span>
              </div>
              <span className="font-bold tracking-wider text-sm">CÍRCULO</span>
            </div>
            <div className="flex items-center gap-1.5 bg-emerald-500/20 backdrop-blur-md border border-emerald-400/20 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-wide text-emerald-100">Ativo</span>
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center flex-1 my-2">
            <div className="bg-white p-2 rounded-xl shadow-lg">
              <img
                alt="QR Code for member verification"
                className="w-24 h-24 md:w-28 md:h-28 mix-blend-multiply opacity-90"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDy0kLWj1vK38V3Fhk_1Uapdc14zSEY_jhSCN5LNLIUC7AUl9tRgQI3xYIDDGyL_S7eTCnzSNuiVN8epcC4EqnsFhRLRCD1M6MJeNXPgC0LQe0jy2yfYk3fDbGXWBnMPcjDoY56bLxzZm-JGjyr-mxAEG_b4gysRtGHhB5cXIeZseGaw9XeXaty4oS686uJxBqiVgKxWvUR1l_kZBCs-yOh9QT-wXnVm16yxJ99rf01RFPdBc2Q-M6uBN5PEsEkokuOWqIRvc5ks9k"
              />
            </div>
            <div className="mt-3 flex items-center gap-1.5 bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
              <span className="material-symbols-outlined text-xs animate-spin" style={{ animationDuration: '3s' }}>sync</span>
              <p className="text-xs font-medium text-white/90 tabular-nums">Novo código em <span className="font-mono font-bold text-white">00:45</span></p>
            </div>
          </div>

          <div className="relative z-10 text-left">
            <p className="text-[10px] uppercase text-white/60 font-medium mb-0.5 ml-0.5 text-left">Nome do Membro</p>
            <h2 className="text-lg font-bold tracking-wide leading-none mb-1 text-white shadow-sm text-left">MARIA OLIVEIRA</h2>
            <p className="font-mono text-sm text-white/80 tracking-widest drop-shadow-sm text-left">8832 1920 3910</p>
          </div>
        </div>

        {/* Flip Action */}
        <button
          onClick={() => navigate('/card-back')}
          className="mt-6 flex items-center gap-2 text-primary dark:text-blue-400 hover:text-blue-300 transition-colors group"
        >
          <div className="p-2 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
            <span className="material-symbols-outlined text-xl">flip_camera_android</span>
          </div>
          <span className="text-sm font-semibold">Virar cartão</span>
        </button>

        <p className="mt-8 text-center text-slate-500 dark:text-slate-400 text-sm max-w-[260px]">
          Apresente este código no caixa para validar seus benefícios exclusivos.
        </p>
      </main>

      {/* Bottom Action Bar */}
      <footer className="fixed bottom-0 w-full left-0 p-4 md:p-6 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark dark:to-transparent z-20 pb-8">
        <div className="max-w-md mx-auto w-full flex flex-col gap-3">
          <button
            onClick={() => navigate('/add-to-wallet')}
            className="w-full h-14 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg hover:shadow-xl active:scale-[0.98] transition-all"
          >
            <span className="material-symbols-outlined">wallet</span>
            <span>Adicionar à Wallet</span>
          </button>
          <button
            onClick={() => navigate('/card-pdf')}
            className="text-slate-500 dark:text-slate-400 font-medium text-sm hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Visualizar em PDF
          </button>
        </div>
      </footer>
    </div>
  );
};

export default DigitalCardFront;
