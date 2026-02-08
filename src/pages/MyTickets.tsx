import React from 'react';
import { useNavigate } from 'react-router-dom';

const MyTickets: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-xl">
        <header className="sticky top-0 z-20 bg-surface-light dark:bg-surface-dark border-b border-divider-light dark:border-divider-dark">
          <div className="flex items-center justify-between px-4 h-16">
            <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined">arrow_back_ios</span>
            </button>
            <h1 className="text-lg font-bold leading-tight tracking-tight text-center flex-1">Meus Chamados</h1>
            <div className="w-10"></div>
          </div>
          <div className="flex px-4">
            <button className="flex-1 py-3 text-sm font-semibold border-b-2 border-primary text-primary transition-colors">Abertos</button>
            <button className="flex-1 py-3 text-sm font-semibold border-b-2 border-transparent text-text-sub-light dark:text-text-sub-dark hover:text-text-main-light dark:hover:text-text-main-dark transition-colors">Resolvidos</button>
          </div>
        </header>

        <main className="flex-1 p-4 flex flex-col gap-4 text-left">
          <div className="flex flex-col gap-3 text-left">
            <div
              onClick={() => navigate('/ticket-chat/12345')}
              className="bg-surface-light dark:bg-surface-dark p-4 rounded-2xl border border-divider-light dark:border-divider-dark shadow-sm active:scale-[0.98] transition-transform cursor-pointer text-left"
            >
              <div className="flex justify-between items-start mb-2 text-left">
                <span className="text-xs font-bold text-text-sub-light dark:text-text-sub-dark tracking-wide uppercase">#12345</span>
                <div className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                  Aguardando
                </div>
              </div>
              <h3 className="font-bold text-text-main-light dark:text-text-main-dark text-base mb-1 text-left">Dificuldade com agendamento médico</h3>
              <p className="text-sm text-text-sub-light dark:text-text-sub-dark line-clamp-2 mb-3 text-left">Tentei marcar uma consulta com o cardiologista pelo app mas não estou conseguindo selecionar a data...</p>
              <div className="flex items-center justify-between pt-3 border-t border-divider-light dark:border-divider-dark text-left">
                <div className="flex items-center gap-2 text-xs text-text-sub-light dark:text-text-sub-dark text-left">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  <span>Criado em 14 Mai, 10:30</span>
                </div>
                <button className="text-primary text-sm font-semibold flex items-center gap-1">
                  Ver mais
                  <span className="material-symbols-outlined text-sm">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </main>

        <button
          onClick={() => navigate('/new-ticket')}
          className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform z-30"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>add</span>
        </button>
      </div>
    </div>
  );
};

export default MyTickets;
