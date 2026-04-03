import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreditCardPayment: React.FC = () => {
  const navigate = useNavigate();
  const [showSaveCard, setShowSaveCard] = useState(true);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-[#111418] dark:text-white transition-colors duration-300">
      <header className="flex items-center justify-between p-4 sticky top-0 z-10 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
        <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-center rounded-full active:bg-black/5 dark:active:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-[#111418] dark:text-white" style={{ fontSize: '24px' }}>arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold leading-tight flex-1 text-center pr-10">Pagamento</h2>
      </header>

      <main className="flex-1 overflow-y-auto pb-32 text-left">
        {/* 3D Card Visual */}
        <div className="px-6 py-6 flex justify-center text-left">
          <div className="bg-gradient-to-br from-[#0667f9] to-[#0448af] w-full max-w-[340px] aspect-[1.58/1] rounded-2xl p-6 relative overflow-hidden shadow-card text-white flex flex-col justify-between select-none text-left">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-primary/40 rounded-full blur-xl"></div>

            <div className="relative flex justify-between items-start z-10 text-left">
              <img alt="Card Chip" className="h-8 rounded opacity-90" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgNXF1tmN0R2QhoWIUv-_rsnV0orjljg20b9V_fPtFPbSUqJWxvf8PPTIFthBRuSXDHpJ-IpUYEXuTXoQuiPHPXCS8OZg3exn7G8hzlirwaoxRN_5pQoCOITsDK4bhnW6lHlg6Yw2ORFt6xvKCaF_9WILe0WA6TW1kednuzAE_lsPzMPaO0UpHDnSup3nQY4fV7uvZgC967RxVcZH086AChb2r8YP74KhFhTC-s-kbqcs3OeZ74sJMsRH2VNknkB37DMdqxQ4LRTc"/>
              <span className="font-bold tracking-wider opacity-80 italic text-xl">VISA</span>
            </div>

            <div className="relative z-10 mt-2 text-left">
              <p className="font-mono text-xl sm:text-2xl tracking-widest drop-shadow-md text-left text-white">0000 0000 0000 0000</p>
            </div>

            <div className="relative flex justify-between items-end z-10 mt-auto text-left">
              <div className="flex flex-col text-left">
                <span className="text-[10px] uppercase opacity-70 tracking-wider mb-0.5 text-left text-white">Nome do Titular</span>
                <p className="font-medium tracking-wide uppercase truncate max-w-[180px] text-left text-white">NOME NO CARTÃO</p>
              </div>
              <div className="flex flex-col items-end text-left text-white">
                <span className="text-[10px] uppercase opacity-70 tracking-wider mb-0.5 text-left text-white">Validade</span>
                <p className="font-mono font-medium text-left text-white">MM/AA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="px-4 space-y-5 text-left">
          <label className="block space-y-2 text-left">
            <span className="text-[#111418] dark:text-white text-sm font-medium text-left">Número do cartão</span>
            <div className="relative text-left">
              <input className="w-full h-12 pl-4 pr-12 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-[#111418] dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-display text-left" inputMode="numeric" placeholder="0000 0000 0000 0000" type="text"/>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-left">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>credit_card</span>
              </div>
            </div>
          </label>

          <label className="block space-y-2 text-left">
            <span className="text-[#111418] dark:text-white text-sm font-medium text-left">Nome impresso no cartão</span>
            <input className="w-full h-12 px-4 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-[#111418] dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-display uppercase text-left" placeholder="COMO NO CARTÃO" type="text"/>
          </label>

          <div className="flex gap-4 text-left">
            <label className="flex-1 space-y-2 text-left">
              <span className="text-[#111418] dark:text-white text-sm font-medium text-left text-left">Validade</span>
              <input className="w-full h-12 px-4 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-[#111418] dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-display text-center" inputMode="numeric" placeholder="MM/AA" type="text"/>
            </label>
            <label className="flex-1 space-y-2 text-left">
              <div className="flex items-center gap-1 text-left text-left">
                <span className="text-[#111418] dark:text-white text-sm font-medium text-left text-left">CVV</span>
                <span className="material-symbols-outlined text-gray-400 text-sm cursor-help" style={{ fontSize: '16px' }}>help</span>
              </div>
              <input className="w-full h-12 px-4 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 text-[#111418] dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-display text-center" inputMode="numeric" maxLength={4} placeholder="123" type="text"/>
            </label>
          </div>

          <label className="flex items-center gap-3 py-2 cursor-pointer group text-left">
            <div className="relative flex items-center text-left">
              <input
                checked={showSaveCard}
                onChange={() => setShowSaveCard(!showSaveCard)}
                className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 checked:border-primary checked:bg-primary transition-all"
                type="checkbox"
              />
              <span className="material-symbols-outlined absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" style={{ fontSize: '16px' }}>check</span>
            </div>
            <span className="text-[#111418] dark:text-white text-sm group-hover:text-primary transition-colors text-left">Salvar cartão para futuras cobranças</span>
          </label>
        </div>
      </main>

      <div className="sticky bottom-0 z-20 w-full bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800 p-4 pb-8 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] text-left">
        <div className="flex flex-col gap-4 max-w-[480px] mx-auto text-left text-left">
          <div className="flex justify-between items-center px-1 text-left text-left">
            <span className="text-[#111418] dark:text-white font-medium text-sm text-left">Resumo do pedido</span>
            <span className="text-[#111418] dark:text-white font-bold text-lg text-left">Total: R$ 24,90<span className="text-sm font-normal text-gray-500 dark:text-gray-400">/mês</span></span>
          </div>
          <button
            onClick={() => navigate('/processing-payment')}
            className="w-full h-12 bg-primary hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-xl shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>lock</span>
            Pagar Agora
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreditCardPayment;
