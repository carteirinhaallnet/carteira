import React from 'react';
import { useNavigate } from 'react-router-dom';

const TicketChat: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 min-h-screen">
      <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark border-x border-divider-light dark:border-divider-dark">
        <header className="flex items-center justify-between p-4 bg-surface-light dark:bg-surface-dark shadow-sm z-10 sticky top-0 shrink-0">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-text-main-light dark:text-text-main-dark">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <div className="flex flex-col items-center">
            <h1 className="text-sm font-bold leading-tight text-center">Chamado #49281</h1>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-text-sub-light dark:text-text-sub-dark">Em Atendimento</span>
            </div>
          </div>
          <div className="w-10"></div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 text-left">
          <div className="flex flex-col gap-1 text-left">
            <div className="bg-surface-light dark:bg-surface-dark rounded-tr-2xl rounded-br-2xl rounded-bl-2xl shadow-sm border border-divider-light dark:border-divider-dark p-4 max-w-[85%] text-left">
              <p className="text-sm leading-relaxed text-left text-slate-900 dark:text-white">Olá, Maria! Sou o João da Central CÍRCULO. Como posso te ajudar com o seu benefício de farmácia hoje?</p>
            </div>
            <span className="text-[10px] text-text-sub-light dark:text-text-sub-dark ml-2 text-left">Atendimento • 14:30</span>
          </div>

          <div className="flex flex-col gap-1 items-end text-right">
            <div className="bg-primary text-white rounded-tl-2xl rounded-bl-2xl rounded-br-2xl shadow-sm p-4 max-w-[85%] text-left">
              <p className="text-sm leading-relaxed text-left text-white">Oi João, boa tarde. Tentei usar o desconto na farmácia agora e não consegui. O sistema deu erro.</p>
            </div>
            <span className="text-[10px] text-text-sub-light dark:text-text-sub-dark mr-2 text-right">Você • 14:32</span>
          </div>
        </main>

        <footer className="p-4 bg-surface-light dark:bg-surface-dark border-t border-divider-light dark:border-divider-dark shrink-0 text-center">
          <div className="flex items-end gap-2 text-left">
            <button className="flex items-center justify-center w-10 h-10 rounded-full text-text-sub-light dark:text-text-sub-dark hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <span className="material-symbols-outlined">attach_file</span>
            </button>
            <div className="flex-1 bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-2 flex items-center min-h-[44px] text-left">
              <textarea className="bg-transparent border-none focus:ring-0 text-sm w-full p-0 resize-none text-text-main-light dark:text-text-main-dark" placeholder="Escreva sua mensagem..." rows={1}></textarea>
            </div>
            <button className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white shadow-md active:scale-95 transition-transform text-center">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default TicketChat;
