import React from 'react';
import { useNavigate } from 'react-router-dom';

const LanguageRegion: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto bg-background-light dark:bg-background-dark overflow-x-hidden transition-colors duration-200">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <button
          onClick={() => navigate(-1)}
          aria-label="Voltar"
          className="flex items-center justify-center p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-slate-900 dark:text-white"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">Idioma e Região</h1>
      </header>

      <main className="flex flex-col gap-6 p-4 pb-12">
        {/* Context Banner */}
        <div className="rounded-xl bg-gradient-to-r from-primary-green/20 to-transparent p-4 flex items-center gap-3 border border-primary-green/10">
          <span className="material-symbols-outlined text-primary-green" style={{ fontVariationSettings: "'FILL' 1" }}>public</span>
          <p className="text-sm font-medium text-slate-700 dark:text-gray-200">
            Personalize sua experiência no Clube CÍRCULO.
          </p>
        </div>

        {/* Language Section */}
        <section>
          <h2 className="text-lg font-bold mb-3 px-1">Idioma</h2>
          <div className="flex flex-col gap-3">
            <label className="group relative flex items-center justify-between gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-forest p-4 cursor-pointer transition-all hover:border-primary-green/50 dark:hover:border-primary-green/50 has-[:checked]:border-primary-green has-[:checked]:bg-primary-green/5 dark:has-[:checked]:bg-primary-green/5">
              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <span className="text-base font-semibold text-slate-900 dark:text-white">Português (Brasil)</span>
                  <span className="text-xs text-slate-500 dark:text-gray-400">Padrão do sistema</span>
                </div>
              </div>
              <input defaultChecked className="form-radio h-5 w-5 border-2 border-gray-300 dark:border-gray-600 bg-transparent text-primary-green focus:ring-0 focus:ring-offset-0 transition-all cursor-pointer" name="language" type="radio" value="pt-br"/>
            </label>
            <label className="group relative flex items-center justify-between gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-forest p-4 cursor-pointer transition-all hover:border-primary-green/50 dark:hover:border-primary-green/50 has-[:checked]:border-primary-green has-[:checked]:bg-primary-green/5 dark:has-[:checked]:bg-primary-green/5">
              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <span className="text-base font-semibold text-slate-900 dark:text-white">Español (América Latina)</span>
                </div>
              </div>
              <input className="form-radio h-5 w-5 border-2 border-gray-300 dark:border-gray-600 bg-transparent text-primary-green focus:ring-0 focus:ring-offset-0 transition-all cursor-pointer" name="language" type="radio" value="es-la"/>
            </label>
            <label className="group relative flex items-center justify-between gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-forest p-4 cursor-pointer transition-all hover:border-primary-green/50 dark:hover:border-primary-green/50 has-[:checked]:border-primary-green has-[:checked]:bg-primary-green/5 dark:has-[:checked]:bg-primary-green/5">
              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <span className="text-base font-semibold text-slate-900 dark:text-white">English (US)</span>
                </div>
              </div>
              <input className="form-radio h-5 w-5 border-2 border-gray-300 dark:border-gray-600 bg-transparent text-primary-green focus:ring-0 focus:ring-offset-0 transition-all cursor-pointer" name="language" type="radio" value="en-us"/>
            </label>
          </div>
        </section>

        {/* Region Section */}
        <section>
          <h2 className="text-lg font-bold mb-3 px-1">Região</h2>
          <div className="bg-surface-light dark:bg-surface-forest rounded-xl border border-gray-200 dark:border-gray-700 p-4 space-y-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-700 dark:text-gray-300" htmlFor="country-select">País</label>
              <div className="relative">
                <select
                  className="form-select w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white h-12 pl-4 pr-10 focus:border-primary-green focus:ring-primary-green"
                  id="country-select"
                  defaultValue="br"
                >
                  <option value="br">Brasil</option>
                  <option value="ar">Argentina</option>
                  <option value="us">United States</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-slate-700 dark:text-gray-300" htmlFor="state-select">Estado / Província</label>
              <div className="relative">
                <select
                  className="form-select w-full rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-slate-900 dark:text-white h-12 pl-4 pr-10 focus:border-primary-green focus:ring-primary-green"
                  id="state-select"
                  defaultValue="sp"
                >
                  <option disabled value="">Selecione seu estado</option>
                  <option value="sp">São Paulo</option>
                  <option value="rj">Rio de Janeiro</option>
                  <option value="mg">Minas Gerais</option>
                  <option value="rs">Rio Grande do Sul</option>
                  <option value="ba">Bahia</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Save Button */}
        <div className="pt-4">
          <button
            onClick={() => navigate(-1)}
            className="w-full bg-primary-green hover:bg-[#0fd050] text-slate-900 font-bold py-4 px-6 rounded-full shadow-lg shadow-primary-green/20 transition-all active:scale-[0.98]"
          >
            Salvar Alterações
          </button>
        </div>
      </main>
    </div>
  );
};

export default LanguageRegion;
