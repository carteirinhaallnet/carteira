import React from 'react';
import { useNavigate } from 'react-router-dom';

const MySubscription: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col items-center justify-start transition-colors duration-300">
      {/* Mobile Container */}
      <div className="w-full max-w-md bg-white dark:bg-gray-900 min-h-screen shadow-2xl relative overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center bg-white dark:bg-gray-900 p-4 sticky top-0 z-20 border-b border-gray-100 dark:border-gray-800">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-900 dark:text-white flex size-10 shrink-0 items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">Minha Assinatura</h2>
        </div>

        {/* Main Content Scrollable Area */}
        <div className="flex-1 overflow-y-auto pb-8">
          {/* Hero / Active Plan Card */}
          <div className="p-4">
            <div className="relative w-full rounded-2xl bg-primary-blue p-6 shadow-lg overflow-hidden group">
              {/* Decorative Background Gradient/Shapes */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
              <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-black opacity-10 rounded-full blur-xl"></div>
              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-1">
                    <span className="bg-green-400/20 text-green-100 border border-green-400/30 text-xs font-bold px-2 py-1 rounded-full w-fit flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">check_circle</span>
                      ATIVO
                    </span>
                    <h3 className="text-white text-2xl font-bold mt-2">Plano Círculo Ouro</h3>
                  </div>
                  <div className="bg-white/20 p-2 rounded-lg">
                    <span className="material-symbols-outlined text-white">stars</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1 mt-2">
                  <p className="text-white/90 text-sm font-medium text-left">Renova em 15 de Outubro</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-white text-3xl font-bold tracking-tight">R$ 29,90</span>
                    <span className="text-white/80 text-sm">/ mês</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features List */}
          <div className="px-6 pb-6 text-left">
            <h4 className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Benefícios Inclusos</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-blue text-[20px]">medical_services</span>
                <p className="text-gray-900 dark:text-white text-sm font-medium">Telemedicina 24h</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-blue text-[20px]">medication</span>
                <p className="text-gray-900 dark:text-white text-sm font-medium">Descontos em Farmácias</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-blue text-[20px]">celebration</span>
                <p className="text-gray-900 dark:text-white text-sm font-medium">Sorteios Mensais</p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-2 bg-background-light dark:bg-background-dark w-full"></div>

          {/* Billing History */}
          <div className="p-4 pt-6 text-left">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="text-gray-900 dark:text-white text-lg font-bold leading-tight">Histórico de Pagamentos</h3>
              <button className="text-primary-blue text-sm font-semibold">Ver todos</button>
            </div>
            <div className="flex flex-col gap-0 px-2">
              {/* Item 1 */}
              <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-full text-gray-600 dark:text-gray-300">
                    <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-gray-900 dark:text-white text-sm font-medium">Setembro 2023</p>
                    <p className="text-green-600 dark:text-green-400 text-xs font-medium flex items-center gap-1">
                      Pago com cartão final 4242
                    </p>
                  </div>
                </div>
                <p className="text-gray-900 dark:text-white text-sm font-bold">R$ 29,90</p>
              </div>
              {/* Item 2 */}
              <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-full text-gray-600 dark:text-gray-300">
                    <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-gray-900 dark:text-white text-sm font-medium">Agosto 2023</p>
                    <p className="text-green-600 dark:text-green-400 text-xs font-medium flex items-center gap-1">
                      Pago com cartão final 4242
                    </p>
                  </div>
                </div>
                <p className="text-gray-900 dark:text-white text-sm font-bold">R$ 29,90</p>
              </div>
            </div>
          </div>

          {/* Actions Section */}
          <div className="p-4 mt-2 flex flex-col gap-3">
            <button
              onClick={() => navigate('/compare-plans')}
              className="w-full bg-primary-blue hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-[20px]">stars</span>
              Alterar Plano
            </button>
            <button
              onClick={() => navigate('/pause-subscription')}
              className="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">pause</span>
              Pausar Assinatura
            </button>
          </div>

          {/* Destructive Action */}
          <div className="p-6 pb-10 flex justify-center">
            <button
              onClick={() => navigate('/retention')}
              className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors flex items-center gap-1"
            >
              Cancelar minha assinatura
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MySubscription;
