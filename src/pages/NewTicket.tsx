import React from 'react';
import { useNavigate } from 'react-router-dom';

const NewTicket: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-200 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl">
        <header className="flex items-center justify-between px-4 py-4 bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md sticky top-0 z-20 border-b border-divider-light dark:border-divider-dark">
          <button onClick={() => navigate(-1)} className="flex items-center text-primary font-medium">
            <span className="material-symbols-outlined mr-1">arrow_back_ios</span>
            <span>Voltar</span>
          </button>
          <h1 className="text-lg font-semibold tracking-tight text-center">Novo Chamado</h1>
          <div className="w-12"></div>
        </header>

        <main className="flex-1 flex flex-col p-5 gap-6 text-left">
          <div className="space-y-1 text-left">
            <h2 className="text-xl font-bold text-text-main-light dark:text-text-main-dark text-left">Como podemos ajudar?</h2>
            <p className="text-sm text-text-sub-light dark:text-text-sub-dark leading-relaxed text-left">Preencha os campos abaixo e nossa equipe entrará em contato em até 24h.</p>
          </div>

          <form className="flex flex-col gap-5 text-left" onSubmit={(e) => { e.preventDefault(); navigate('/my-tickets'); }}>
            <div className="flex flex-col gap-2 text-left">
              <label className="text-sm font-semibold text-text-main-light dark:text-text-main-dark ml-1 text-left" htmlFor="category">Assunto Principal</label>
              <div className="relative text-left">
                <select className="w-full bg-surface-light dark:bg-surface-dark border-divider-light dark:border-divider-dark rounded-xl py-3 px-4 appearance-none focus:ring-2 focus:ring-primary focus:border-primary text-text-main-light dark:text-text-main-dark" id="category">
                  <option disabled selected value="">Selecione uma categoria</option>
                  <option value="pagamento">Pagamento e Mensalidade</option>
                  <option value="beneficios">Dúvidas sobre Benefícios</option>
                </select>
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-sub-light">unfold_more</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 text-left">
              <label className="text-sm font-semibold text-text-main-light dark:text-text-main-dark ml-1 text-left" htmlFor="subject">Título do Chamado</label>
              <input className="w-full bg-surface-light dark:bg-surface-dark border-divider-light dark:border-divider-dark rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary focus:border-primary text-text-main-light dark:text-text-main-dark" id="subject" placeholder="Ex: Não consigo acessar meu benefício" type="text"/>
            </div>

            <div className="flex flex-col gap-2 text-left">
              <label className="text-sm font-semibold text-text-main-light dark:text-text-main-dark ml-1 text-left" htmlFor="description">Descrição detalhada</label>
              <textarea className="w-full bg-surface-light dark:bg-surface-dark border-divider-light dark:border-divider-dark rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary focus:border-primary text-text-main-light dark:text-text-main-dark resize-none" id="description" placeholder="Conte-nos o que está acontecendo..." rows={6}></textarea>
            </div>

            <button className="flex items-center justify-center gap-2 py-3 px-4 border-2 border-dashed border-divider-light dark:border-divider-dark rounded-xl text-text-sub-light dark:text-text-sub-dark hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors" type="button">
              <span className="material-symbols-outlined">attach_file</span>
              <span className="font-medium">Adicionar arquivos ou fotos</span>
            </button>
          </form>
        </main>

        <footer className="p-4 bg-surface-light dark:bg-surface-dark border-t border-divider-light dark:border-divider-dark sticky bottom-0 text-center">
          <button
            onClick={() => navigate('/my-tickets')}
            className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <span>Enviar Chamado</span>
            <span className="material-symbols-outlined">send</span>
          </button>
        </footer>
      </div>
    </div>
  );
};

export default NewTicket;
