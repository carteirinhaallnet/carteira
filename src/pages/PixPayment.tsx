import React from 'react';
import { useNavigate } from 'react-router-dom';

const PixPayment: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex justify-center font-display antialiased text-slate-900 dark:text-white transition-colors duration-300">
      <div className="relative flex h-full min-h-screen w-full max-w-md flex-col overflow-hidden bg-white dark:bg-slate-900 shadow-xl border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <header className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-10">
          <button onClick={() => navigate(-1)} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] text-center flex-1 pr-10">Pagamento via Pix</h2>
        </header>

        <main className="flex-1 overflow-y-auto pb-32 text-left">
          <div className="flex justify-center py-6 px-4 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 dark:bg-blue-900/30 px-4 py-2 text-primary font-semibold text-sm">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>timer</span>
              <span>Seu código expira em 14:59</span>
            </div>
          </div>

          <div className="px-6 mb-6 text-center">
            <div className="flex flex-col items-center justify-center rounded-2xl bg-white dark:bg-slate-800 shadow-sm p-6 border border-slate-100 dark:border-slate-700">
              <div className="relative w-64 h-64 bg-white p-2 rounded-xl mb-4 border border-slate-100">
                <div
                  className="w-full h-full bg-contain bg-center bg-no-repeat"
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBbDhsPK80jNmaREcFzZrQbWszMcYXLD6h4Qum_528pZT3dai2cW_MF13n-juQ0EbZPgLz_vZnq_hEL74LrLpGXEOPUN6m9KQxvAhZvJ5sAbhsmad5YTlzi8TU2QeMEmGop-_U6DIGm3R86PwuhghXGTtB-Fe5a3nEbvqpUZmU30Tf1d6aZp4WoRawYeTyTHDpb38qSgRTjz6avpNlGJZyWvez4_88XeRYE8Geg3HRFlpCz8ZP-LsJxalEOuFs9VcDGKorBtcHrUtI')" }}
                ></div>
              </div>
              <p className="text-slate-900 dark:text-white text-lg font-bold leading-tight text-center mb-1">Escaneie o QR Code</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm text-center">Utilize a câmera do celular ou o app do seu banco.</p>
            </div>
          </div>

          <div className="px-6 mb-8 text-left text-left">
            <label className="block mb-2 text-left">
              <span className="text-slate-900 dark:text-white text-base font-medium text-left">Pix Copia e Cola</span>
            </label>
            <div className="relative flex items-center mb-3 text-left">
              <input className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 py-3.5 pl-4 pr-12 text-slate-600 dark:text-slate-300 font-mono text-sm focus:border-primary focus:ring-1 focus:ring-primary truncate" readOnly type="text" value="00020126580014BR.GOV.BCB.PIX0136123e4567-e89b-12d3-a456-4266141740005204000053039865802BR5913Ciclo Beneficios6008Sao Paulo62070503***63041D3D"/>
              <div className="absolute right-3 text-slate-400 flex items-center pointer-events-none">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>content_copy</span>
              </div>
            </div>
            <button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 active:scale-[0.98] text-white font-bold py-3.5 px-4 rounded-xl transition-all shadow-md shadow-blue-500/20">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>content_copy</span>
              <span>Copiar código Pix</span>
            </button>
          </div>
        </main>

        <footer
          onClick={() => navigate('/payment-approved')}
          className="absolute bottom-0 left-0 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 p-4 pb-8 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] cursor-pointer"
        >
          <div className="flex items-center justify-center gap-3 text-slate-600 dark:text-slate-300 text-center">
            <span className="material-symbols-outlined animate-spin text-primary" style={{ fontSize: '24px' }}>progress_activity</span>
            <span className="font-medium text-sm">Aguardando confirmação do banco...</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default PixPayment;
