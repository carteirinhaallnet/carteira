import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const FinalConfirmation: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout
      showBackButton={false}
      showBottomNav={false}
      showNotifications={false}
    >
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 w-full max-w-md mx-auto text-center">
        <div className="w-24 h-24 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 mb-8 animate-bounce">
          <span className="material-symbols-outlined text-5xl font-variation-settings-fill">check_circle</span>
        </div>

        <h2 className="text-3xl font-black text-gray-900 dark:text-white leading-tight mb-4">
          Assinatura Cancelada
        </h2>

        <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-10">
          Sua assinatura foi cancelada com sucesso. Você ainda pode aproveitar seus benefícios até o final do período atual em <span className="font-bold text-gray-900 dark:text-white">15/10/2025</span>.
        </p>

        <div className="w-full bg-blue-50 dark:bg-blue-900/10 rounded-2xl p-6 border border-blue-100 dark:border-blue-800/30 text-left mb-10">
          <p className="text-blue-800 dark:text-blue-300 text-sm leading-relaxed">
            Sentiremos sua falta! Se mudar de ideia, você pode reativar sua assinatura a qualquer momento com apenas um clique.
          </p>
        </div>

        <button
          onClick={() => navigate('/login')}
          className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-lg py-4 rounded-xl shadow-lg transition-all active:scale-[0.98]"
        >
          Voltar para o Início
        </button>
      </div>
    </Layout>
  );
};

export default FinalConfirmation;
