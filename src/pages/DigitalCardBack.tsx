import React from 'react';
import { useNavigate } from 'react-router-dom';

const DigitalCardBack: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark">
        {/* Header */}
        <header className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark shadow-sm z-10 sticky top-0">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-text-main-light dark:text-text-main-dark"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold leading-tight tracking-tight text-center flex-1">Verso do Cartão</h1>
          <button
            onClick={() => navigate('/card')}
            className="flex items-center gap-1 text-primary hover:text-blue-700 font-semibold text-sm px-2 py-1 rounded transition-colors"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>flip</span>
            <span>Frente</span>
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col p-4 gap-6">
          {/* Digital Card (Verso) */}
          <div className="w-full bg-surface-light dark:bg-surface-dark rounded-xl shadow-lg border border-divider-light dark:border-divider-dark overflow-hidden flex flex-col relative group transform transition-transform duration-300">
            {/* Magnetic Strip Visual */}
            <div className="w-full h-12 bg-gray-800 mt-6"></div>
            <div className="p-6 flex flex-col gap-6 text-left">
              {/* Signature / Security Code area simulation */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-10 bg-gray-100 dark:bg-gray-700 rounded relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)', backgroundSize: '10px 10px' }}></div>
                </div>
                <div className="bg-white px-2 py-1 rounded border border-gray-200 text-gray-900 font-mono text-sm">
                  CVV 123
                </div>
              </div>
              {/* Card Info Grid */}
              <div className="grid grid-cols-2 gap-y-5 gap-x-4 text-left">
                <div className="col-span-2 text-left">
                  <p className="text-xs font-medium text-text-sub-light dark:text-text-sub-dark uppercase tracking-wider mb-1 text-left">Plano</p>
                  <p className="text-lg font-bold text-primary text-left">Família CÍRCULO</p>
                </div>
                <div className="text-left">
                  <p className="text-xs font-medium text-text-sub-light dark:text-text-sub-dark uppercase tracking-wider mb-1 text-left">Validade</p>
                  <p className="text-base font-semibold text-left">12/2025</p>
                </div>
                <div className="text-left">
                  <p className="text-xs font-medium text-text-sub-light dark:text-text-sub-dark uppercase tracking-wider mb-1 text-left">Membro Desde</p>
                  <p className="text-base font-semibold text-left">05/2021</p>
                </div>
              </div>
              {/* Legal Text */}
              <div className="text-xs text-text-sub-light dark:text-text-sub-dark leading-relaxed border-t border-divider-light dark:border-divider-dark pt-4 text-left">
                <p>Este cartão é de uso pessoal e intransferível. A apresentação deste é obrigatória para obtenção dos benefícios. Sujeito às regras do regulamento vigente.</p>
              </div>
              {/* Barcode Section */}
              <div className="bg-white p-4 rounded-lg flex flex-col items-center justify-center gap-2 border border-divider-light">
                <div className="w-full h-14 bg-repeat-x" style={{ backgroundImage: 'linear-gradient(90deg, #000 0%, #000 2%, transparent 2%, transparent 3%, #000 3%, #000 6%, transparent 6%, transparent 8%, #000 8%, #000 9%, transparent 9%, transparent 12%)', backgroundSize: '10% 100%' }}></div>
                <p className="text-gray-900 font-mono text-sm tracking-widest font-bold">8912 3341 0092 1182</p>
              </div>
            </div>
          </div>

          {/* Support Section */}
          <div className="flex flex-col gap-3 mt-2 text-left">
            <h3 className="text-lg font-bold text-text-main-light dark:text-text-main-dark px-1 text-left">Central de Atendimento</h3>
            {/* Phone Support Card */}
            <a className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-divider-light dark:border-divider-dark active:bg-gray-50 dark:active:bg-gray-800 transition-colors" href="tel:08001234567">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm font-medium text-text-sub-light dark:text-text-sub-dark text-left">Ligar para Suporte</span>
                  <span className="text-lg font-bold text-text-main-light dark:text-text-main-dark text-left">0800 123 4567</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-text-sub-light dark:text-text-sub-dark">chevron_right</span>
            </a>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DigitalCardBack;
