import React from 'react';
import Header from '../components/Header';
import PageContainer from '../components/ui/PageContainer';
import PageHeader from '../components/ui/PageHeader';
import PaymentBridge from '../components/payment/PaymentBridge';

const PlansPage: React.FC = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
    <Header showBack title="Plans & features" />
    <PageContainer width="wide" className="space-y-4">
      <PageHeader title="Plans & features" subtitle="Compare plans and preview gated features (demo)" />
      <PaymentBridge />
    </PageContainer>
  </div>
);

export default PlansPage;
