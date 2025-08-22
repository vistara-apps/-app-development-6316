import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import ICODashboard from './components/ICODashboard';
import StakingTiers from './components/StakingTiers';
import RaiseManager from './components/RaiseManager';
import TokenMetrics from './components/TokenMetrics';

function App() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8">
        {!isConnected ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="glass-card p-12 max-w-md">
              <h2 className="text-3xl font-bold gradient-text mb-4">
                Welcome to Pump-Native ICO
              </h2>
              <p className="text-pump-200 mb-8">
                Connect your wallet to participate in the next generation of decentralized fundraising
              </p>
              <ConnectButton />
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {activeTab === 'dashboard' && <ICODashboard />}
            {activeTab === 'staking' && <StakingTiers />}
            {activeTab === 'raise' && <RaiseManager />}
            {activeTab === 'metrics' && <TokenMetrics />}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;