import React from 'react';
import { useNavigate } from 'react-router-dom';

const BoletoPayment: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#101418] dark:text-gray-100 flex flex-col min-h-screen overflow-hidden transition-colors duration-300">
      <header className="flex items-center justify-between p-4 bg-white dark:bg-[#1a2634] shadow-sm z-10 sticky top-0">
        <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-[#101418] dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10 text-[#101418] dark:text-white">
          Pagamento
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-24 px-4 w-full max-w-md mx-auto text-left">
        <div className="flex flex-col items-center pt-8 pb-6 text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
            <span className="material-symbols-outlined font-variation-settings-fill" style={{ fontSize: '36px' }}>check_circle</span>
          </div>
          <h2 className="text-2xl font-bold text-center text-[#101418] dark:text-white mb-2">Boleto gerado!</h2>
          <p className="text-gray-500 dark:text-gray-400 text-center text-base leading-relaxed max-w-[280px]">
            Tudo certo. Agora é só realizar o pagamento no seu banco de preferência.
          </p>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-800/50 rounded-xl p-4 mb-6 flex items-start gap-3 text-left">
          <span className="material-symbols-outlined text-amber-600 dark:text-amber-500 shrink-0 mt-0.5">schedule</span>
          <div className="flex flex-col gap-1 text-left">
            <p className="text-sm font-bold text-amber-800 dark:text-amber-400 text-left">Atenção ao prazo</p>
            <p className="text-sm text-amber-700 dark:text-amber-300/80 leading-normal text-left">
              A compensação do pagamento pode levar até 3 dias úteis para ser confirmada.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1a2634] rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden mb-6 text-left">
          <div className="p-6 flex flex-col items-center justify-center bg-white border-b border-gray-100 dark:border-gray-800 text-center">
            <div
              className="w-full h-20 bg-center bg-contain bg-no-repeat opacity-90"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB2UQFiqSQCGiP5JZksYRmGs5YVll6u-NvunfYJTG67lSia2ZCSRd7mk9I7ntQnlk-a9j0lQ3MbCisG5iOjIKmiqJftxXH_po3d7nwzTbDAi7CLdS3ftlQJDnaZuGhgmKRKjPxn_59_bY1incvze1wGq57_7iXzu3xTNYIY5_RE-N-ogn6ViATZnvl2j1szUEf7dU5V_5Ah37svcg8HYCLJazJXF6pPxjNzZPa3pZrkYqkYzSny_cskVCCVErlox9sQDIrmxMUgJOw')" }}
            ></div>
          </div>
          <div className="p-4 flex flex-col gap-3 text-left">
            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1 text-left">Código de barras</label>
            <div className="relative text-left">
              <div className="w-full bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700 rounded-lg py-3 px-4 text-[#101418] dark:text-gray-200 font-mono text-sm sm:text-base break-all tracking-wider text-left">
                34191.79001 01043.510047 40045.250004 8 91230026000
              </div>
            </div>
            <button className="flex items-center justify-center gap-2 w-full py-3 bg-primary/10 hover:bg-primary/20 rounded-lg text-primary font-semibold transition-colors">
              <span className="material-symbols-outlined text-[20px]">content_copy</span>
              <span>Copiar código</span>
            </button>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 w-full p-4 bg-white/90 dark:bg-[#1a2634]/90 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 z-20 transition-colors duration-300">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/home')}
            className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
          >
            <span>Ir para o App</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BoletoPayment;
