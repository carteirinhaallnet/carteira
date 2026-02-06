import React from 'react';
import { useNavigate } from 'react-router-dom';

const CouponDetails: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col relative overflow-x-hidden text-slate-900 dark:text-slate-100 pb-24 transition-colors duration-300">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between p-4 h-16 max-w-md mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors text-slate-800 dark:text-white"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight text-center flex-1 pr-10">Detalhes do Cupom</h1>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto flex flex-col items-center pt-6 px-4">
        {/* Partner & Discount Hero */}
        <div className="flex flex-col items-center w-full gap-4 mb-8">
          <div className="bg-white dark:bg-slate-800 p-2 rounded-full shadow-sm ring-1 ring-slate-100 dark:ring-slate-700">
            <div
              className="w-24 h-24 rounded-full bg-cover bg-center"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB0r8wLQjHYxtzIas6-T9GikmYtQPbtIssdTF1Kh3VjvrYTtRQMPNiqAnma5DyzVCuSXwYx4h6GZ60Es0_b57B_8_egHQfyZn2FqY2OBvgVYa5kFPi1vwYnIAIrZxEO9PaHytGvki1mo78DsV6DaSNT9-5I_OpLHYMOmJHnUcfVhzTABwZarkhs1kXXVp1WnL3QVtTgiFD_e0Kkuyt_JzoKX7mwM7QH0JeQ6yMRaM5BI49O5fjl0kpzqrpgN_kxlMHxLtmynlfY1Ic')" }}
            ></div>
          </div>
          <div className="text-center space-y-1">
            <p className="text-slate-500 dark:text-slate-400 font-medium">Lojas Renner</p>
            <h2 className="text-5xl font-extrabold text-primary-deep-blue tracking-tight">20% OFF</h2>
            <p className="text-slate-600 dark:text-slate-300 max-w-[280px] mx-auto leading-relaxed">
              Desconto válido para todo o setor de vestuário e calçados.
            </p>
          </div>
        </div>

        {/* Coupon Code Box */}
        <div className="w-full mb-8">
          <div className="relative bg-white dark:bg-slate-800 rounded-xl border-2 border-dashed border-primary-deep-blue/40 p-6 flex flex-col items-center gap-4 shadow-sm">
            {/* Decorative Ticket notches */}
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-background-light dark:bg-background-dark rounded-full"></div>
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-background-light dark:bg-background-dark rounded-full"></div>
            <div className="text-center">
              <p className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-1">Seu código de desconto</p>
              <div className="text-2xl font-mono font-bold text-slate-800 dark:text-white tracking-wider select-all">CIRCULO20</div>
            </div>
            <button className="group w-full max-w-[200px] h-11 flex items-center justify-center gap-2 bg-primary-deep-blue/10 hover:bg-primary-deep-blue text-primary-deep-blue hover:text-white font-bold rounded-lg transition-all duration-300">
              <span className="material-symbols-outlined text-[20px] transition-transform group-active:scale-90">content_copy</span>
              <span>Copiar código</span>
            </button>
          </div>
          <p className="text-center text-xs text-slate-400 mt-2">Toque em copiar para transferir o código</p>
        </div>

        {/* Instructions */}
        <div className="w-full bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm mb-6 text-left">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-primary-deep-blue">
              <span className="material-symbols-outlined">info</span>
            </div>
            <h3 className="font-bold text-lg">Como usar</h3>
          </div>
          <ol className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-3 space-y-6 text-left">
            <li className="ml-6 text-left">
              <span className="absolute flex items-center justify-center w-6 h-6 bg-slate-100 dark:bg-slate-700 rounded-full -left-[13px] ring-4 ring-white dark:ring-slate-800">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">1</span>
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-300 text-left">Copie o código <strong className="text-slate-900 dark:text-white">CIRCULO20</strong> clicando no botão acima.</p>
            </li>
            <li className="ml-6 text-left">
              <span className="absolute flex items-center justify-center w-6 h-6 bg-slate-100 dark:bg-slate-700 rounded-full -left-[13px] ring-4 ring-white dark:ring-slate-800">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300">2</span>
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-300 text-left">Toque em "Ir para a loja" para acessar o site parceiro.</p>
            </li>
          </ol>
        </div>
      </main>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 z-40">
        <div className="max-w-md mx-auto">
          <button className="w-full h-12 bg-primary-deep-blue hover:bg-blue-600 text-white font-bold text-base rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <span>Ir para a loja</span>
            <span className="material-symbols-outlined text-[20px]">open_in_new</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CouponDetails;
