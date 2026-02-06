import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const OrderGas: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-background-dark text-white' : 'bg-background-light text-text-main-light'}`}>
      <header className={`sticky top-0 z-10 flex items-center px-4 py-4 ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} border-b border-divider-light dark:border-divider-dark`}>
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold">Pedir Gás</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-5 flex flex-col gap-8 pb-32">
        <section className="flex flex-col items-center gap-4 text-center">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
            <span className="material-symbols-outlined !text-5xl">propane_tank</span>
          </div>
          <div>
            <h2 className="text-xl font-bold">Ultragaz</h2>
            <p className="text-text-sub-light dark:text-text-sub-dark">Entrega rápida em sua região</p>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-text-sub-light">Endereço de Entrega</h3>
          <div className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-4 rounded-xl border border-divider-light dark:border-divider-dark flex items-center gap-4`}>
            <span className="material-symbols-outlined text-primary">location_on</span>
            <div className="flex-1">
              <p className="font-semibold text-sm">Av. Paulista, 1000 - Apto 42</p>
              <p className="text-xs text-text-sub-light">Bela Vista, São Paulo - SP</p>
            </div>
            <button className="text-primary text-xs font-bold">Trocar</button>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-text-sub-light">Quantidade</h3>
          <div className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-5 rounded-xl border border-divider-light dark:border-divider-dark flex justify-between items-center`}>
            <div className="flex flex-col">
              <span className="font-bold">Botijão 13kg</span>
              <span className="text-xs text-text-sub-light">Preço tabelado CÍRCULO</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-lg border border-divider-light dark:border-divider-dark flex items-center justify-center"
              >
                <span className="material-symbols-outlined">remove</span>
              </button>
              <span className="text-lg font-bold w-4 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center"
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-text-sub-light">Pagamento</h3>
          <div className={`${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'} p-4 rounded-xl border border-divider-light dark:border-divider-dark flex items-center gap-4`}>
            <span className="material-symbols-outlined text-gray-400">credit_card</span>
            <div className="flex-1">
              <p className="font-medium text-sm">Mastercard •••• 8832</p>
              <p className="text-xs text-green-600">Pagamento no App (Desconto ativo)</p>
            </div>
            <span className="material-symbols-outlined text-gray-400">expand_more</span>
          </div>
        </section>
      </main>

      <footer className={`fixed bottom-0 left-0 right-0 p-6 border-t border-divider-light dark:border-divider-dark ${theme === 'dark' ? 'bg-surface-dark' : 'bg-white'}`}>
        <div className="flex justify-between items-center mb-4 px-2">
          <span className="text-text-sub-light">Total a pagar:</span>
          <span className="text-2xl font-black text-primary">R$ { (quantity * 105.00).toFixed(2) }</span>
        </div>
        <button
          onClick={() => navigate('/order-tracking/1')}
          className="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
        >
          Confirmar Pedido
        </button>
      </footer>
    </div>
  );
};

export default OrderGas;
