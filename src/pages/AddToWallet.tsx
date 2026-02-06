import React from 'react';
import { useNavigate } from 'react-router-dom';

const AddToWallet: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased text-gray-900 dark:text-white transition-colors duration-200">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-white dark:bg-background-dark shadow-xl">
        {/* Header */}
        <div className="flex items-center p-4 pb-2 justify-between sticky top-0 z-10 bg-white dark:bg-background-dark">
          <button
            onClick={() => navigate(-1)}
            className="flex size-12 shrink-0 items-center justify-center cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined text-gray-900 dark:text-white" style={{ fontSize: '24px' }}>arrow_back</span>
          </button>
          <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">
            Adicionar à Wallet
          </h2>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center">
          {/* Hero Illustration */}
          <div className="w-full px-6 py-6 flex justify-center">
            <div
              className="w-full aspect-[4/3] bg-center bg-no-repeat bg-cover rounded-2xl overflow-hidden shadow-sm relative group"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDyBiYpRtEf-ZBYs0h_zEbbn1bJu-slDDCytebri3JHkkrDtX2Lv1AEeD6podWsGC2eha4h44kr1bDt4y5_j-eEarzxroZIlHn-43QFfcaIIsW5F-SOeW0ZYHRAzhW6_-YnawvVu5QeU6cWGFYemOOkzswBtwRuQKESndZswvpyBQpqds3C9ialYar5lg_688RQ4L9nK7NPRqPKW0gInl4eMQ8Q8kZFXLUQpoJDmIZLSJIcP8WFJr4_dXTbycZfIcUkogU4rt45Z9Y')" }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            </div>
          </div>

          {/* Title & Description */}
          <div className="w-full px-6 text-center mb-6">
            <h2 className="text-gray-900 dark:text-white tracking-tight text-[28px] font-bold leading-tight mb-2 text-center">
              Sua carteirinha sempre à mão
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-base text-center">
              Adicione ao seu celular para usar quando quiser.
            </p>
          </div>

          {/* Benefits List */}
          <div className="w-full px-4 flex flex-col gap-3 mb-8 text-left">
            <div className="flex items-center gap-4 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700/50 text-left">
              <div className="flex items-center justify-center rounded-full bg-primary/10 shrink-0 size-10 text-primary">
                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>wifi_off</span>
              </div>
              <div className="flex flex-col text-left">
                <p className="text-gray-900 dark:text-white text-base font-semibold leading-normal text-left">Acesse mesmo sem internet</p>
                <p className="text-gray-500 dark:text-gray-400 text-sm text-left">Não gaste seus dados móveis</p>
              </div>
            </div>
          </div>

          <div className="flex-grow"></div>

          {/* Action Area */}
          <div className="w-full px-6 pb-8 flex flex-col gap-4 items-center">
            <button className="w-full h-[52px] bg-black text-white rounded-xl flex items-center justify-center gap-3 hover:opacity-90 transition-opacity relative overflow-hidden group">
              <span className="material-symbols-outlined font-variation-settings-fill">wallet</span>
              <div className="flex flex-col items-start leading-none text-left">
                <span className="text-[10px] font-medium uppercase tracking-wide opacity-80 text-left">Adicionar à</span>
                <span className="text-lg font-bold font-display tracking-tight text-left">Apple Wallet</span>
              </div>
            </button>
            <button className="w-full h-[52px] bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <span className="material-symbols-outlined text-primary font-variation-settings-fill">account_balance_wallet</span>
              <div className="flex flex-col items-start leading-none text-left">
                <span className="text-[10px] font-medium uppercase tracking-wide opacity-60 text-left">Adicionar ao</span>
                <span className="text-lg font-bold font-display tracking-tight text-left">Google Carteira</span>
              </div>
            </button>
            <button
              onClick={() => navigate('/card')}
              className="mt-2 text-gray-500 dark:text-gray-400 font-medium text-sm hover:text-gray-900 dark:hover:text-white transition-colors py-2 px-4 rounded-lg"
            >
              Agora não
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddToWallet;
