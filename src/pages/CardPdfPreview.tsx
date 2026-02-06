import React from 'react';
import { useNavigate } from 'react-router-dom';

const CardPdfPreview: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display antialiased h-screen flex flex-col overflow-hidden transition-colors duration-300">
      {/* Header */}
      <header className="flex-none h-16 px-4 flex items-center justify-between bg-white dark:bg-[#0f1723] border-b border-gray-200 dark:border-gray-800 z-20">
        <button
          onClick={() => navigate(-1)}
          aria-label="Fechar"
          className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-slate-600 dark:text-slate-300"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight text-center truncate px-2">Visualizar Carteirinha</h1>
        <button aria-label="Compartilhar" className="p-2 -mr-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-primary">
          <span className="material-symbols-outlined text-2xl">ios_share</span>
        </button>
      </header>

      {/* Main Content Area - PDF Preview */}
      <main className="flex-1 relative w-full h-full overflow-hidden bg-gray-200/50 dark:bg-black/20 flex flex-col items-center justify-center p-4 sm:p-8">
        <div className="relative w-full max-w-[360px] aspect-[210/297] bg-white shadow-2xl rounded-sm overflow-hidden transform transition-transform duration-300 group">
          <div className="w-full h-full flex flex-col p-6 relative text-left">
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0667f9 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            {/* Doc Header */}
            <div className="flex justify-between items-start mb-8 border-b-2 border-primary pb-4 text-left">
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest text-left">Clube de Benefícios</span>
                <h2 className="text-2xl font-black text-primary tracking-tight text-left">CÍRCULO</h2>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl font-variation-settings-fill">verified_user</span>
              </div>
            </div>
            {/* User Info Section */}
            <div className="flex-1 flex flex-col gap-6 text-left">
              <div className="flex gap-4 items-center text-left">
                <div className="w-20 h-24 bg-gray-100 border border-gray-200 rounded overflow-hidden flex-shrink-0 relative">
                  <div className="absolute inset-0 bg-center bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDRSIUogCtQ94OBqeU080ZJZ-mxBKuN9-0GrGY9NgbGIP7fG41JgquJoOEYV8kMSubC3Z3uwyFy6e__Wk8RF0IcQky6PnMb9v52Qi4LegOa7B1mDetZnuJfAhxaWbHgbAnm2ug2TUnOdGd7-QYXF1egwtd04Be_XAgfjAROb_YvEgjr6WPrUC1Cl3tpNwq4EM2F5y0UrNmOWwvx41R6B5SM9EqaBXFlhtgt3eNQGCLNkgEaops0hnEoH2o2mWBRk9TMV0rRHH_rXgQ')" }}></div>
                </div>
                <div className="flex flex-col gap-1 text-left">
                  <span className="text-[10px] text-gray-500 uppercase font-semibold text-left">Nome do Associado</span>
                  <span className="text-lg font-bold text-slate-900 leading-tight text-left">Maria da Silva Santos</span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-green-100 text-green-800 w-fit">ATIVO</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-2 text-left">
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-gray-500 uppercase font-semibold text-left">CPF</span>
                  <span className="text-sm font-medium text-slate-900 text-left">123.456.789-00</span>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] text-gray-500 uppercase font-semibold text-left">Matrícula</span>
                  <span className="text-sm font-medium text-slate-900 text-left">987654321</span>
                </div>
              </div>
            </div>
            {/* Footer of Doc */}
            <div className="mt-4 pt-4 border-t border-gray-100 text-center">
              <p className="text-[8px] text-gray-400 leading-relaxed">
                Este documento é pessoal e intransferível.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Actions */}
      <footer className="flex-none p-4 pb-8 bg-white dark:bg-[#0f1723] border-t border-gray-200 dark:border-gray-800 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-md mx-auto w-full flex flex-col gap-3">
          <button className="w-full h-14 bg-primary hover:bg-blue-600 active:bg-blue-700 text-white rounded-lg font-bold text-base flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-500/30">
            <span className="material-symbols-outlined">download</span>
            Baixar PDF
          </button>
        </div>
      </footer>
    </div>
  );
};

export default CardPdfPreview;
