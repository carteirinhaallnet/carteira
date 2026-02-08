import React from 'react';
import Layout from '../components/Layout';

const PrivacyPolicy: React.FC = () => {
  return (
    <Layout title="Privacidade" showBackButton showBottomNav={false}>
      <div className="px-6 py-8 text-left max-w-md mx-auto">
        <h2 className="text-xl font-bold mb-4">Privacidade de Dados</h2>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
          Sua privacidade é importante para nós. Esta política descreve como coletamos e usamos seus dados...
        </p>
        {/* More dummy text */}
        <div className="h-40"></div>
      </div>
    </Layout>
  );
};

export default PrivacyPolicy;
