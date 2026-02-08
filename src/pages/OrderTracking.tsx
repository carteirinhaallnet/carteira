import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const OrderTracking: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const { id: _id } = useParams();

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'}`}>
      <header className={`sticky top-0 z-10 flex items-center px-4 py-4 ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} border-b border-divider-light dark:border-divider-dark`}>
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold">Acompanhar Pedido</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-5 flex flex-col gap-6">
        <div className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-6 rounded-2xl shadow-sm border border-divider-light dark:border-divider-dark text-center`}>
          <p className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Pedido #G-88231</p>
          <h2 className="text-2xl font-black mb-1">Saiu para entrega</h2>
          <p className="text-sm text-text-sub-light">Previsão: 15-25 minutos</p>
        </div>

        {/* Status Timeline */}
        <div className="flex flex-col gap-8 relative pl-10 py-4">
          <div className="absolute left-[15px] top-6 bottom-6 w-0.5 bg-divider-light dark:bg-divider-dark"></div>

          <div className="relative flex items-center">
            <div className="absolute -left-10 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white border-4 border-background-light dark:border-background-dark z-10">
              <span className="material-symbols-outlined text-sm">check</span>
            </div>
            <div>
              <p className="font-bold text-sm">Pedido recebido</p>
              <p className="text-xs text-text-sub-light">14:30</p>
            </div>
          </div>

          <div className="relative flex items-center">
            <div className="absolute -left-10 w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white border-4 border-background-light dark:border-background-dark z-10">
              <span className="material-symbols-outlined text-sm">check</span>
            </div>
            <div>
              <p className="font-bold text-sm">Preparando botijão</p>
              <p className="text-xs text-text-sub-light">14:35</p>
            </div>
          </div>

          <div className="relative flex items-center">
            <div className="absolute -left-10 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white border-4 border-background-light dark:border-background-dark z-10 animate-pulse">
              <span className="material-symbols-outlined text-sm">delivery_dining</span>
            </div>
            <div>
              <p className="font-bold text-sm text-primary">A caminho do seu endereço</p>
              <p className="text-xs text-text-sub-light">14:45</p>
            </div>
          </div>

          <div className="relative flex items-center opacity-40">
            <div className="absolute -left-10 w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-white border-4 border-background-light dark:border-background-dark z-10">
              <span className="material-symbols-outlined text-sm">home</span>
            </div>
            <div>
              <p className="font-bold text-sm">Entregue</p>
              <p className="text-xs text-text-sub-light">Aguardando...</p>
            </div>
          </div>
        </div>

        <div className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-4 rounded-xl border border-divider-light dark:border-divider-dark flex items-center gap-4`}>
          <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGPFwu5VEPl_OyqMbR89UT9leo2F-2IoDsp2BuCDaxkrhuGh8i7m1mXRDtu24iQDR32GBX1puspa9R6SDDYCNuXwiN9WHV02Nz8BiAzM3KkjIFVeFNe6mRyUq4_cNC4tQBMrqF4nh02YD94bqRwxPj2IVmUP02QHI5OAq5CR45PbLZlY2hci-97y57JNeRysA4h_95lrxvHWRndaYWiWuhuXcdl-NZgE7hsbec52iL_RF54TeNsnHO9yx2r9Uffr1IsMKe3gK3viE" alt="Entregador" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-sm">Ricardo Mendes</p>
            <p className="text-xs text-text-sub-light">Entregador Ultragaz</p>
          </div>
          <button className="p-2 rounded-full bg-green-500 text-white">
            <span className="material-symbols-outlined">call</span>
          </button>
        </div>
      </main>

      <footer className="p-6">
        <button
          onClick={() => navigate('/home')}
          className={`w-full h-12 rounded-xl border border-divider-light dark:border-divider-dark font-bold text-sm transition-all hover:bg-gray-100 dark:hover:bg-gray-800`}
        >
          Voltar para Início
        </button>
      </footer>
    </div>
  );
};

export default OrderTracking;
