import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProcessingPayment: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/payment-approved');
    }, 4000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col relative overflow-hidden text-[#101418] dark:text-white selection:bg-primary/30 transition-colors duration-300">
      <div className="absolute top-0 left-0 w-full p-6 flex justify-center items-center z-10 text-center">
        <div className="flex items-center gap-2 opacity-80 text-center">
          <span className="material-symbols-outlined text-primary" style={{ fontSize: '20px' }}>stars</span>
          <span className="text-sm font-semibold tracking-wide uppercase text-gray-500 dark:text-gray-400">Círculo</span>
        </div>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-md mx-auto z-0 text-center">
        <div className="relative w-48 h-48 mb-8 flex items-center justify-center text-center">
          <div className="absolute inset-0 bg-primary/10 dark:bg-primary/20 rounded-full blur-2xl transform scale-75 animate-pulse text-center"></div>
          <div aria-label="Processing animation" className="relative z-10 w-full h-full rounded-full flex items-center justify-center text-center" role="img">
            <img
              alt="Processing"
              className="w-32 h-32 object-contain drop-shadow-xl animate-bounce"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjV8LzVDVb2JRwyEMWA4293Te9AP_IqDtiVLWBc9JTC4LR64Uz1wvZ8DmPseZSWRB2cMTr4Ur33UIC-b8RQvLgXGO5dBLzK1DhRTQwoMpDxDFz4zGv6aG5--CTjWdt_MYgVSDv6A-bxl2UPsCMEy7hgvHONGqjtYQd7tr5sfluRBsaVte5s5JKpRpm-PoXZTc0LMHukh_Z-2M-I7uehNj1UKT_bIUETO8i5JgqHXbix86zPR6bQo06bzwZUF9jwqZpDPdfQm5qLhw"
            />
          </div>
        </div>

        <div className="text-center space-y-3 mb-12 text-center">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#101418] dark:text-white text-center">Processando pagamento...</h1>
          <p className="text-gray-500 dark:text-gray-400 text-base font-medium text-center">Não feche o app</p>
        </div>

        <div className="w-full max-w-[240px] flex flex-col gap-4 text-center">
          <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden relative text-center">
            <div className="absolute top-0 left-0 h-full w-full bg-primary rounded-full origin-left animate-indeterminate text-center"></div>
          </div>
          <div className="flex justify-center items-center gap-2 mt-2 text-center">
            <span className="material-symbols-outlined text-green-600 dark:text-green-400" style={{ fontSize: '16px' }}>lock</span>
            <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">Ambiente seguro</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProcessingPayment;
