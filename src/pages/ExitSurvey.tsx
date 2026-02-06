import React from 'react';
import { useNavigate } from 'react-router-dom';

const ExitSurvey: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased min-h-screen flex flex-col selection:bg-primary-green selection:text-background-dark transition-colors duration-300">
      {/* Top App Bar */}
      <header className="sticky top-0 z-10 flex items-center justify-between bg-surface-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-3 border-b border-transparent dark:border-white/5">
        <button
          onClick={() => navigate(-1)}
          className="flex size-10 items-center justify-center rounded-full text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
          type="button"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h1 className="text-base font-bold leading-tight tracking-tight text-center flex-1 pr-10">Cancelar assinatura</h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col w-full max-w-md mx-auto p-4 pb-24">
        {/* Header Text */}
        <div className="mb-6 mt-2 text-left">
          <h2 className="text-[28px] font-bold leading-tight tracking-tight mb-2 text-slate-900 dark:text-white">
            Por que você deseja cancelar?
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed text-left">
            Sua opinião é muito importante para melhorarmos o CÍRCULO.
          </p>
        </div>

        {/* Survey Options */}
        <form className="flex flex-col gap-3 text-left">
          <label className="group relative flex items-center gap-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-surface-light dark:bg-surface-rich-green p-4 cursor-pointer transition-all hover:border-primary-green dark:hover:border-primary-green has-[:checked]:border-primary-green has-[:checked]:bg-primary-green/5 dark:has-[:checked]:bg-primary-green/10 shadow-sm">
            <input className="h-5 w-5 appearance-none rounded-full border-2 border-slate-300 dark:border-slate-500 bg-transparent focus:outline-none checked:bg-primary-green checked:border-primary-green transition-all" name="cancel_reason" type="radio" value="price"/>
            <span className="text-slate-900 dark:text-white text-base font-medium group-hover:text-primary-green transition-colors">Preço alto</span>
          </label>
          <label className="group relative flex items-center gap-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-surface-light dark:bg-surface-rich-green p-4 cursor-pointer transition-all hover:border-primary-green dark:hover:border-primary-green has-[:checked]:border-primary-green has-[:checked]:bg-primary-green/5 dark:has-[:checked]:bg-primary-green/10 shadow-sm">
            <input className="h-5 w-5 appearance-none rounded-full border-2 border-slate-300 dark:border-slate-500 bg-transparent focus:outline-none checked:bg-primary-green checked:border-primary-green transition-all" name="cancel_reason" type="radio" value="not_using"/>
            <span className="text-slate-900 dark:text-white text-base font-medium group-hover:text-primary-green transition-colors">Não estou usando</span>
          </label>

          {/* Textarea */}
          <div className="mt-6 flex flex-col gap-3">
            <label className="text-slate-900 dark:text-white text-base font-medium text-left" htmlFor="feedback">
              Conte mais detalhes <span className="text-slate-400 font-normal text-sm">(opcional)</span>
            </label>
            <div className="relative">
              <textarea
                className="w-full min-h-[144px] rounded-2xl border border-slate-200 dark:border-white/10 bg-surface-light dark:bg-surface-rich-green p-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary-green focus:ring-1 focus:ring-primary-green resize-none transition-all shadow-sm text-base leading-normal"
                id="feedback"
                placeholder="Digite aqui seu feedback para nos ajudar a melhorar..."
              ></textarea>
            </div>
          </div>
        </form>
      </main>

      {/* Footer Action */}
      <div className="fixed bottom-0 left-0 w-full bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-t border-slate-200 dark:border-white/5 p-4 z-20">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/retention')}
            className="w-full bg-primary-green hover:bg-[#0fd650] active:scale-[0.98] transition-all text-background-dark font-bold text-lg h-14 rounded-full flex items-center justify-center gap-2"
          >
            <span>Enviar e Continuar</span>
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </button>
          <button
            onClick={() => navigate(-1)}
            className="w-full mt-3 py-2 text-slate-500 dark:text-slate-400 text-sm font-medium hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          >
            Prefiro não responder agora
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExitSurvey;
