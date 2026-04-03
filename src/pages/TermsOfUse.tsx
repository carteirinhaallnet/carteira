import React from 'react';
import Layout from '../components/Layout';

const TermsOfUse: React.FC = () => {
  return (
    <Layout title="Termos de Uso" showBackButton showBottomNav={false}>
      <div className="px-6 py-8 text-left max-w-md mx-auto">
        <h2 className="text-xl font-bold mb-4">1. Aceitação dos Termos</h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
          Ao utilizar o aplicativo CÍRCULO, você concorda com os termos e condições aqui descritos...
        </p>
        <h2 className="text-xl font-bold mb-4">2. Uso do Serviço</h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
          O CÍRCULO é um clube de benefícios que oferece descontos e serviços exclusivos para seus membros...
        </p>
        {/* More dummy text */}
        <div className="h-40"></div>
      </div>
    </Layout>
  );
};

export default TermsOfUse;
