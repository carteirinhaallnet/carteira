import React from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const CancelSubscription: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout
      title="Confirmar Cancelamento"
      showBackButton
      showBottomNav={false}
      showNotifications={false}
    >
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 w-full max-w-md mx-auto text-center">
        <div className="w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400 mb-6">
          <span className="material-symbols-outlined text-4xl font-variation-settings-fill">warning</span>
        </div>

        <h2 className="text-2xl font-black text-gray-900 dark:text-white leading-tight mb-4">
          Tem certeza que deseja cancelar?
        </h2>

        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed mb-8">
          Você perderá acesso imediato a todos os benefícios, incluindo telemedicina e descontos exclusivos em mais de 30.000 parceiros.
        </p>

        <div className="w-full bg-gray-50 dark:bg-surface-dark rounded-2xl p-6 border border-gray-100 dark:border-gray-800 mb-8 text-left">
          <h3 className="font-bold text-sm text-gray-900 dark:text-white mb-3">O que você perde:</h3>
          <ul className="flex flex-col gap-2">
            <li className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="material-symbols-outlined text-red-500 text-lg">close</span>
              <span>Telemedicina ilimitada 24h</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="material-symbols-outlined text-red-500 text-lg">close</span>
              <span>Descontos de até 80% em farmácias</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="material-symbols-outlined text-red-500 text-lg">close</span>
              <span>Cashback em grandes redes de varejo</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 w-full bg-white/95 dark:bg-background-dark/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 p-5 pb-8 z-50">
        <div className="max-w-md mx-auto w-full flex flex-col gap-3">
          <button
            onClick={() => navigate('/home')}
            className="w-full bg-primary-blue hover:bg-blue-600 text-white font-bold text-lg py-4 rounded-xl shadow-lg transition-all active:scale-[0.98]"
          >
            Não, quero manter
          </button>
          <button
            onClick={() => navigate('/final-confirmation')}
            className="w-full bg-transparent text-red-500 font-bold text-sm py-3 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors"
          >
            Confirmar cancelamento definitivo
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default CancelSubscription;
