import React from 'react';
import { useNavigate } from 'react-router-dom';

const PaymentMethod: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main-light dark:text-white min-h-screen flex flex-col font-display antialiased transition-colors duration-300">
      <header className="sticky top-0 z-10 bg-surface-light dark:bg-surface-dark px-4 py-3 flex items-center shadow-sm">
        <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <span className="material-symbols-outlined text-text-main-light dark:text-white">arrow_back_ios_new</span>
        </button>
        <h1 className="flex-1 text-center text-lg font-bold text-text-main-light dark:text-white pr-10">Pagamento</h1>
      </header>

      <main className="flex-1 px-4 py-6 flex flex-col gap-6 max-w-md mx-auto w-full text-left">
        <section className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 text-left">
          <h2 className="text-sm font-semibold text-text-sub-light dark:text-gray-400 mb-3 uppercase tracking-wider text-left">Resumo do Pedido</h2>
          <div className="flex gap-4 text-left">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-gray-100 relative">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCPcCncXuH9eyvGQ-9Q2wxwl6QY1YD2DGLXvccft-7ifPm7BultbrdlmgyyGgNNXGrpyT45_iRSlodzf0YtMJ4jQxzCCa6eQPK39CJT1fhJHIlNYKt200TBN3_XK5NIqZSbdxsp5QW3jCJ2Eje8Ris7OQ3jcHzFa_shEZIFZ6ENnf0VfbxwC8oskGqbFS_C7f96tt3Ikp8FFf43Ltsl3ZDG00D2kvdsRKdPeLHD5uvK0CCYW7HVbw_LH2A5UhAdn5-oj5-S8rCtGRo')" }}></div>
            </div>
            <div className="flex flex-col justify-center flex-1 text-left">
              <h3 className="font-bold text-lg text-text-main-light dark:text-white leading-tight text-left text-left">Assinatura CÍRCULO Gold</h3>
              <p className="text-text-sub-light dark:text-gray-400 text-sm mt-1 text-left">Plano Mensal</p>
              <div className="mt-2 font-bold text-primary text-left">R$ 29,90 <span className="text-xs text-text-sub-light dark:text-gray-500 font-normal">/ mês</span></div>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-3 text-left">
          <h3 className="text-lg font-bold text-text-main-light dark:text-white px-1 text-left">Escolha como pagar</h3>
          <div className="flex flex-col gap-3 text-left">
            <label onClick={() => navigate('/credit-card-payment')} className="relative group cursor-pointer text-left">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-transparent shadow-sm hover:border-primary hover:bg-primary/5 transition-all duration-200">
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-text-main-light dark:text-white group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined">credit_card</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-text-main-light dark:text-white text-left">Cartão de Crédito</p>
                  <p className="text-xs text-text-sub-light dark:text-gray-400 text-left">Até 3x sem juros</p>
                </div>
                <span className="material-symbols-outlined text-gray-400">chevron_right</span>
              </div>
            </label>

            <label onClick={() => navigate('/pix-payment')} className="relative group cursor-pointer text-left">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-transparent shadow-sm hover:border-primary hover:bg-primary/5 transition-all duration-200">
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-text-main-light dark:text-white group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined">qr_code_2</span>
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 text-left">
                    <p className="font-semibold text-text-main-light dark:text-white text-left">PIX</p>
                    <span className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Rápido</span>
                  </div>
                  <p className="text-xs text-text-sub-light dark:text-gray-400 text-left">Aprovação imediata</p>
                </div>
                <span className="material-symbols-outlined text-gray-400">chevron_right</span>
              </div>
            </label>

            <label onClick={() => navigate('/boleto-payment')} className="relative group cursor-pointer text-left">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-surface-light dark:bg-surface-dark border border-transparent shadow-sm hover:border-primary hover:bg-primary/5 transition-all duration-200">
                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-text-main-light dark:text-white group-hover:scale-105 transition-transform">
                  <span className="material-symbols-outlined">barcode_scanner</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-text-main-light dark:text-white text-left">Boleto Bancário</p>
                  <p className="text-xs text-text-sub-light dark:text-gray-400 text-left">Pode levar até 3 dias úteis</p>
                </div>
                <span className="material-symbols-outlined text-gray-400">chevron_right</span>
              </div>
            </label>
          </div>
        </section>

        <section className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex items-center gap-3 text-left">
          <div className="text-primary text-left">
            <span className="material-symbols-outlined text-[24px]">confirmation_number</span>
          </div>
          <div className="flex-1 relative text-left">
            <input className="w-full bg-transparent border-none p-0 text-sm focus:ring-0 placeholder:text-text-sub-light dark:placeholder:text-gray-500 text-text-main-light dark:text-white font-medium" placeholder="Tem cupom de desconto?" type="text"/>
          </div>
          <button className="text-sm font-bold text-primary hover:text-primary/80 transition-colors">Aplicar</button>
        </section>
      </main>

      <footer className="sticky bottom-0 bg-surface-light dark:bg-surface-dark border-t border-gray-100 dark:border-gray-800 p-4 pb-8 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] text-left">
        <div className="max-w-md mx-auto w-full flex flex-col gap-4 text-left">
          <div className="flex justify-between items-end mb-2 text-left">
            <p className="text-sm text-text-sub-light dark:text-gray-400 text-left">Total a pagar:</p>
            <div className="text-2xl font-bold text-text-main-light dark:text-white text-left">R$ 29,90</div>
          </div>
          <button className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2">
            Continuar para Pagamento
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
          <div className="flex items-center justify-center gap-1.5 text-xs text-text-sub-light dark:text-gray-500 opacity-80 text-center">
            <span className="material-symbols-outlined text-[14px]">lock</span>
            <span>Ambiente 100% seguro</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PaymentMethod;
