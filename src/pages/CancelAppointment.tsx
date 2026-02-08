import React from 'react';
import { useNavigate } from 'react-router-dom';

const CancelAppointment: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display antialiased text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <header className="sticky top-0 z-10 bg-surface-light dark:bg-surface-slate border-b border-gray-100 dark:border-gray-800 px-4 py-3 flex items-center gap-3 shadow-sm">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight flex-1 text-center pr-10">Cancelar Consulta</h1>
      </header>

      <main className="flex-1 flex flex-col px-4 pt-8 pb-6 overflow-y-auto w-full max-w-md mx-auto text-left">
        <div className="flex flex-col items-center text-center mb-8 text-center">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-full mb-4 ring-1 ring-yellow-100 dark:ring-yellow-900/40">
            <span className="material-symbols-outlined text-yellow-500 text-[48px] font-variation-settings-fill">warning</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">Deseja cancelar esta consulta?</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-[280px]">
            Esta ação não pode ser desfeita. Por favor, confirme os dados abaixo.
          </p>
        </div>

        <div className="bg-surface-light dark:bg-surface-slate rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mb-8 flex items-center gap-4 text-left">
          <div className="relative shrink-0 text-left">
            <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden ring-2 ring-white dark:ring-gray-600 text-left">
              <img
                alt="Doctor"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDU6oe0Cgcxt02oOipFIUmM1VObtBNm2cZwW9I-MBnfE2tARuao1tFFicWFyThBJDFCJuLeT7ZoOcPAL2uoEGoLWufL9FyQ51-ztP_mTaibqHIDs_gvVLjaxDiWQDNnVh3U8acCINenz3KltKvSkS8WJ8IMM_HPJN7YWtdtHsVkNjzlbhuK4ZVho63h51gGJrPOnYkJZFPys69MCcfv8eiqtg3vS264krXvv4nbVbozRRanS0AK-Vh0JoKXxq8ohuzKNNKwpNVgknw"
              />
            </div>
          </div>
          <div className="flex-1 min-w-0 text-left">
            <h3 className="font-bold text-gray-900 dark:text-white truncate text-left">Dr. Ana Souza</h3>
            <p className="text-primary text-sm font-medium mb-1 text-left">Cardiologia</p>
          </div>
        </div>

        <div className="mb-auto text-left">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 pl-1 text-left" htmlFor="reason">Por qual motivo você está cancelando?</label>
          <div className="relative text-left">
            <select className="w-full appearance-none bg-surface-light dark:bg-surface-slate text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600 rounded-lg py-3.5 pl-4 pr-10 focus:ring-2 focus:ring-primary focus:border-primary outline-none text-base shadow-sm transition-all cursor-pointer" id="reason">
              <option disabled selected value="">Selecione um motivo...</option>
              <option value="conflict">Conflito de horário</option>
              <option value="better">Já melhorei</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-3 mt-8 text-left">
          <button
            onClick={() => navigate('/home')}
            className="w-full bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-semibold py-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 group"
          >
            <span>Confirmar Cancelamento</span>
            <span className="material-symbols-outlined text-white/80 group-hover:text-white text-lg transition-colors">close</span>
          </button>
          <button
            onClick={() => navigate(-1)}
            className="w-full bg-transparent hover:bg-primary/5 active:bg-primary/10 text-primary font-medium py-3 rounded-xl transition-colors"
          >
            Voltar e manter consulta
          </button>
        </div>
      </main>
    </div>
  );
};

export default CancelAppointment;
