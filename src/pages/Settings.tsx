import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen w-full flex flex-col max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl overflow-hidden transition-colors duration-300">
      {/* Top App Bar */}
      <header className="flex items-center justify-between p-4 sticky top-0 z-20 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-lg border-b border-black/5 dark:border-white/5">
        <button
          onClick={() => navigate(-1)}
          className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-slate-900 dark:text-white"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>arrow_back</span>
        </button>
        <h2 className="text-lg font-bold leading-tight flex-1 text-center pr-10">Configurações</h2>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col p-4 space-y-6 overflow-y-auto no-scrollbar pb-10">
        {/* Section: Geral */}
        <section>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wide px-4 pb-2">Geral</h3>
          <div className="flex flex-col bg-surface-light dark:bg-surface-dark rounded-2xl shadow-sm overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
            {/* Theme Toggle */}
            <div className="flex items-center gap-4 p-4 justify-between active:bg-slate-50 dark:active:bg-slate-800/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-primary-green shrink-0 size-10">
                  <span className="material-symbols-outlined">{theme === 'dark' ? 'dark_mode' : 'light_mode'}</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-base font-medium leading-normal">Tema Escuro</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Ajustar aparência</p>
                </div>
              </div>
              <div className="shrink-0">
                <label className="relative flex h-[32px] w-[52px] cursor-pointer items-center rounded-full border-2 border-transparent bg-slate-200 dark:bg-slate-700 transition-colors duration-300 has-[:checked]:bg-primary-green has-[:checked]:border-primary-green">
                  <input
                    className="peer invisible absolute"
                    type="checkbox"
                    checked={theme === 'dark'}
                    onChange={toggleTheme}
                  />
                  <div className="absolute left-[2px] h-[24px] w-[24px] rounded-full bg-white shadow-md transition-all duration-300 peer-checked:left-[24px] peer-checked:bg-white dark:bg-slate-400 dark:peer-checked:bg-white"></div>
                </label>
              </div>
            </div>
            {/* Language */}
            <button
              onClick={() => navigate('/language-region')}
              className="flex items-center gap-4 p-4 justify-between w-full text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-primary-green shrink-0 size-10">
                  <span className="material-symbols-outlined">language</span>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-base font-medium leading-normal line-clamp-1">Idioma</p>
                  <p className="text-emerald-700 dark:text-emerald-400 text-sm font-normal leading-normal line-clamp-1">Português (Brasil)</p>
                </div>
              </div>
              <div className="shrink-0 text-slate-400 dark:text-slate-600 group-hover:text-primary-green transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </button>
            {/* Region */}
            <button
              onClick={() => navigate('/language-region')}
              className="flex items-center gap-4 p-4 justify-between w-full text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-primary-green shrink-0 size-10">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-base font-medium leading-normal line-clamp-1">Região</p>
                  <p className="text-emerald-700 dark:text-emerald-400 text-sm font-normal leading-normal line-clamp-1">São Paulo, SP</p>
                </div>
              </div>
              <div className="shrink-0 text-slate-400 dark:text-slate-600 group-hover:text-primary-green transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </button>
            {/* Account Security */}
            <button
              onClick={() => navigate('/security')}
              className="flex items-center gap-4 p-4 justify-between w-full text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-primary-green shrink-0 size-10">
                  <span className="material-symbols-outlined">security</span>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-base font-medium leading-normal line-clamp-1">Segurança</p>
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-normal leading-normal">Senha e Biometria</p>
                </div>
              </div>
              <div className="shrink-0 text-slate-400 dark:text-slate-600 group-hover:text-primary-green transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </button>
            {/* Privacy */}
            <button
              onClick={() => navigate('/privacy')}
              className="flex items-center gap-4 p-4 justify-between w-full text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-primary-green shrink-0 size-10">
                  <span className="material-symbols-outlined">visibility</span>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-base font-medium leading-normal line-clamp-1">Privacidade</p>
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-normal leading-normal">Dados e LGPD</p>
                </div>
              </div>
              <div className="shrink-0 text-slate-400 dark:text-slate-600 group-hover:text-primary-green transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </div>
            </button>
          </div>
        </section>

        {/* Section: Armazenamento */}
        <section>
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wide px-4 pb-2">Armazenamento</h3>
          <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center rounded-xl bg-orange-50 dark:bg-orange-900/20 text-orange-500 shrink-0 size-10">
                <span className="material-symbols-outlined">cached</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <p className="font-medium text-slate-900 dark:text-white">Cache do Aplicativo</p>
                  <span className="text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded-md">24.5 MB</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-snug">Limpar o cache pode resolver problemas de carregamento e liberar espaço.</p>
              </div>
            </div>
            {/* Ghost Button */}
            <button className="w-full group relative flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-primary-green/50 dark:hover:border-primary-green/50 hover:bg-primary-green/5 dark:hover:bg-primary-green/10 transition-all duration-300">
              <span className="material-symbols-outlined text-slate-500 group-hover:text-primary-green transition-colors text-[20px]">delete_outline</span>
              <span className="font-semibold text-slate-600 dark:text-slate-300 group-hover:text-primary-green dark:group-hover:text-primary-green transition-colors">Limpar Cache</span>
            </button>
          </div>
        </section>

        <div className="flex-1"></div>

        {/* Footer Section */}
        <footer className="flex flex-col items-center gap-6 py-6 border-t border-slate-100 dark:border-slate-800/50 mt-4">
          <div className="flex items-center gap-6">
            <button className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary-green dark:hover:text-primary-green transition-colors">Termos de Uso</button>
            <div className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600"></div>
            <button className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary-green dark:hover:text-primary-green transition-colors">Privacidade</button>
          </div>
          <div className="text-center space-y-1">
            <div className="flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-primary-green text-lg">verified</span>
              <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Versão 2.4.0</p>
            </div>
            <p className="text-[10px] text-slate-300 dark:text-slate-600">CÍRCULO Benefícios © 2024</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Settings;
