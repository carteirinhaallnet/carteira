import React from 'react';
import { useNavigate } from 'react-router-dom';

const PersonalData: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col min-h-screen w-full max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-xl pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 border-b border-gray-200 dark:border-gray-800 transition-colors">
        <button
          onClick={() => navigate(-1)}
          className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition text-[#111418] dark:text-white group"
        >
          <span className="material-symbols-outlined group-hover:-translate-x-0.5 transition-transform" style={{ fontSize: '24px' }}>arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#111418] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">Dados Pessoais</h2>
      </div>

      {/* Profile Section */}
      <div className="flex flex-col items-center pt-6 pb-2 px-4">
        <div className="relative mb-4 group cursor-pointer">
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-28 w-28 shadow-md border-4 border-white dark:border-gray-800"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuADb0nVPa5Ok4H54Bx3EVPIU6AhUxvtKAQMW2-A_DKAqWa3HkS_P2GZMTrMH_sas1F_uKSQlvltcyNMptiHzg7aIi3nCYeKrbfGsBf_5GA8Q6RXp3yWMauVqQlVi5nIchtyuSUsZyBYTN44fkuEuZgjBdLjh5HbR9zbTMjN4HfLoxJxYesn8IUZV_4QtDOxKBahgsAmivj4kUZLHd6IJtWkCuWZQlo1lCgy8mO8-BxMz5CtnevsnV5DKujYZDi8YHVeUPVVhYFBz90')" }}
          ></div>
          <div className="absolute bottom-0 right-0 bg-primary-blue text-white rounded-full p-2 border-2 border-white dark:border-gray-800 shadow-sm flex items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>photo_camera</span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center text-center space-y-1">
          <p className="text-[#111418] dark:text-white text-[22px] font-bold leading-tight tracking-tight">Maria da Silva</p>
          <p className="text-[#617189] dark:text-gray-400 text-sm font-normal leading-normal max-w-[280px]">Mantenha seus dados atualizados para não perder benefícios exclusivos.</p>
        </div>
      </div>

      {/* Form Content */}
      <div className="flex flex-col px-4 pt-6 gap-6">
        {/* Personal Info Section */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[#111418] dark:text-white tracking-tight text-xl font-bold leading-tight flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-blue" style={{ fontSize: '24px' }}>person</span>
            Informações Básicas
          </h3>
          <div className="flex flex-col gap-4 bg-white dark:bg-[#1a2636] p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
            <label className="flex flex-col w-full">
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal pb-2">Nome Completo</p>
              <input className="form-input flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary-blue/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-[#101722] h-12 placeholder:text-[#9aa2b1] dark:placeholder:text-gray-500 px-4 text-base transition-all" type="text" defaultValue="Maria da Silva"/>
            </label>
            <label className="flex flex-col w-full">
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal pb-2">Email</p>
              <input className="form-input flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary-blue/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-[#101722] h-12 placeholder:text-[#9aa2b1] dark:placeholder:text-gray-500 px-4 text-base transition-all" type="email" defaultValue="maria.silva@email.com"/>
            </label>
            <div className="flex gap-4">
              <label className="flex flex-col w-1/2">
                <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal pb-2">Celular</p>
                <input className="form-input flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary-blue/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-[#101722] h-12 placeholder:text-[#9aa2b1] dark:placeholder:text-gray-500 px-4 text-base transition-all" type="tel" defaultValue="(11) 98765-4321"/>
              </label>
              <label className="flex flex-col w-1/2">
                <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal pb-2">Nascimento</p>
                <input className="form-input flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary-blue/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-[#101722] h-12 placeholder:text-[#9aa2b1] dark:placeholder:text-gray-500 px-4 text-base transition-all" type="date" defaultValue="1985-05-20"/>
              </label>
            </div>
          </div>
        </div>

        {/* Address Section */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[#111418] dark:text-white tracking-tight text-xl font-bold leading-tight flex items-center gap-2">
            <span className="material-symbols-outlined text-primary-blue" style={{ fontSize: '24px' }}>location_on</span>
            Endereço
          </h3>
          <div className="flex flex-col gap-4 bg-white dark:bg-[#1a2636] p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex gap-3 items-end">
              <label className="flex flex-col w-full">
                <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal pb-2">CEP</p>
                <div className="relative">
                  <input className="form-input flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary-blue/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-[#101722] h-12 placeholder:text-[#9aa2b1] dark:placeholder:text-gray-500 pl-4 pr-12 text-base transition-all" type="text" defaultValue="01234-567"/>
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary-blue hover:bg-primary-blue/10 rounded-full transition">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>search</span>
                  </button>
                </div>
              </label>
            </div>
            <label className="flex flex-col w-full">
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal pb-2">Rua / Logradouro</p>
              <input className="form-input flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary-blue/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-[#101722] h-12 placeholder:text-[#9aa2b1] dark:placeholder:text-gray-500 px-4 text-base transition-all" type="text" defaultValue="Av. Paulista"/>
            </label>
            <div className="flex gap-4">
              <label className="flex flex-col w-1/3">
                <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal pb-2">Número</p>
                <input className="form-input flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary-blue/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-[#101722] h-12 placeholder:text-[#9aa2b1] dark:placeholder:text-gray-500 px-4 text-base transition-all" type="text" defaultValue="1000"/>
              </label>
              <label className="flex flex-col w-2/3">
                <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal pb-2">Complemento</p>
                <input className="form-input flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary-blue/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-[#101722] h-12 placeholder:text-[#9aa2b1] dark:placeholder:text-gray-500 px-4 text-base transition-all" placeholder="Opcional" type="text" defaultValue="Apto 42"/>
              </label>
            </div>
            <label className="flex flex-col w-full">
              <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal pb-2">Bairro</p>
              <input className="form-input flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary-blue/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-[#101722] h-12 placeholder:text-[#9aa2b1] dark:placeholder:text-gray-500 px-4 text-base transition-all" type="text" defaultValue="Bela Vista"/>
            </label>
            <div className="flex gap-4">
              <label className="flex flex-col w-2/3">
                <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal pb-2">Cidade</p>
                <input className="form-input flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary-blue/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-[#101722] h-12 placeholder:text-[#9aa2b1] dark:placeholder:text-gray-500 px-4 text-base transition-all" type="text" defaultValue="São Paulo"/>
              </label>
              <label className="flex flex-col w-1/3">
                <p className="text-[#111418] dark:text-gray-200 text-sm font-medium leading-normal pb-2">UF</p>
                <div className="relative">
                  <select className="form-select flex w-full rounded-xl text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary-blue/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-[#101722] h-12 px-4 text-base transition-all appearance-none">
                    <option defaultValue="SP">SP</option>
                    <option value="RJ">RJ</option>
                    <option value="MG">MG</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>expand_more</span>
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-30">
        <div className="max-w-md mx-auto bg-white/90 dark:bg-[#101722]/90 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-6 flex-1 bg-primary-blue text-white shadow-lg shadow-primary-blue/30 hover:bg-blue-600 active:scale-[0.98] transition-all duration-200">
            <span className="text-base font-bold leading-normal tracking-[0.015em]">Salvar Alterações</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonalData;
