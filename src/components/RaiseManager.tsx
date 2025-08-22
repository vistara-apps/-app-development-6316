import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Shield, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

interface RaiseProject {
  id: string;
  name: string;
  description: string;
  targetAmount: number;
  raisedAmount: number;
  minContribution: number;
  maxContribution: number;
  endDate: string;
  status: 'active' | 'success' | 'failed' | 'pending';
  escrowAddress: string;
  tokenSymbol: string;
}

const RaiseManager: React.FC = () => {
  const [selectedCurrency, setSelectedCurrency] = useState<'SOL' | 'USDC'>('SOL');
  const [contributionAmount, setContributionAmount] = useState('');
  const [selectedProject, setSelectedProject] = useState<string>('');

  const mockProjects: RaiseProject[] = [
    {
      id: '1',
      name: 'DeFi Protocol X',
      description: 'Next-generation AMM with advanced yield farming capabilities',
      targetAmount: 1000000,
      raisedAmount: 750000,
      minContribution: 100,
      maxContribution: 50000,
      endDate: '2024-02-15',
      status: 'active',
      escrowAddress: '0x742d35Cc4Bf0A6b8D1...F89ef6E',
      tokenSymbol: 'DPX'
    },
    {
      id: '2',
      name: 'GameFi Revolution',
      description: 'Play-to-earn gaming ecosystem with NFT integration',
      targetAmount: 500000,
      raisedAmount: 520000,
      minContribution: 50,
      maxContribution: 25000,
      endDate: '2024-01-30',
      status: 'success',
      escrowAddress: '0x8f3C2e1A47bD9F7c3...A8d4C2',
      tokenSymbol: 'GFR'
    },
    {
      id: '3',
      name: 'Green Energy DAO',
      description: 'Decentralized renewable energy investment platform',
      targetAmount: 2000000,
      raisedAmount: 800000,
      minContribution: 200,
      maxContribution: 100000,
      endDate: '2024-03-01',
      status: 'active',
      escrowAddress: '0x1A7e5f4B8c9D2E3F4...B5c6D7',
      tokenSymbol: 'GED'
    }
  ];

  const handleContribute = (projectId: string) => {
    if (!contributionAmount || parseFloat(contributionAmount) <= 0) return;
    
    console.log(`Contributing ${contributionAmount} ${selectedCurrency} to project ${projectId}`);
    // Here you would integrate with the escrow smart contract
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <TrendingUp className="w-5 h-5 text-blue-400" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'failed': return <AlertCircle className="w-5 h-5 text-red-400" />;
      default: return <AlertCircle className="w-5 h-5 text-yellow-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-blue-400';
      case 'success': return 'text-green-400';
      case 'failed': return 'text-red-400';
      default: return 'text-yellow-400';
    }
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold gradient-text mb-4">Raise Manager</h2>
        <p className="text-pump-200 text-lg">
          Secure escrow-based fundraising with automatic deployment and refund mechanisms
        </p>
      </div>

      {/* Contribution Interface */}
      <div className="glass-card p-6 max-w-md mx-auto">
        <h3 className="text-xl font-bold text-pump-300 mb-4 flex items-center">
          <DollarSign className="w-5 h-5 mr-2" />
          Make Contribution
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-pump-400 mb-2">Currency</label>
            <div className="flex space-x-2">
              <button
                onClick={() => setSelectedCurrency('SOL')}
                className={`flex-1 py-2 px-4 rounded-lg transition-all duration-200 ${
                  selectedCurrency === 'SOL' ? 'pump-button' : 'pump-button-outline'
                }`}
              >
                SOL
              </button>
              <button
                onClick={() => setSelectedCurrency('USDC')}
                className={`flex-1 py-2 px-4 rounded-lg transition-all duration-200 ${
                  selectedCurrency === 'USDC' ? 'pump-button' : 'pump-button-outline'
                }`}
              >
                USDC
              </button>
            </div>
          </div>
          
          <div>
            <label className="block text-sm text-pump-400 mb-2">Amount</label>
            <input
              type="number"
              placeholder={`Enter ${selectedCurrency} amount`}
              value={contributionAmount}
              onChange={(e) => setContributionAmount(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-pump-800/50 border border-pump-600 text-white placeholder-pump-400 focus:outline-none focus:border-pump-400"
            />
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockProjects.map((project, index) => {
          const progressPercentage = (project.raisedAmount / project.targetAmount) * 100;
          
          return (
            <motion.div
              key={project.id}
              className="glass-card p-6 hover:scale-105 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-pump-300">{project.name}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      {getStatusIcon(project.status)}
                      <span className={`text-sm font-semibold ${getStatusColor(project.status)}`}>
                        {project.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">{project.tokenSymbol}</div>
                    <div className="text-xs text-pump-400">Token</div>
                  </div>
                </div>

                <p className="text-pump-400 text-sm">{project.description}</p>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-pump-400">Progress</span>
                    <span className="text-pump-300">{progressPercentage.toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-pump-800 rounded-full h-3">
                    <div
                      className="progress-bar h-3 rounded-full"
                      style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-pump-400">
                      ${project.raisedAmount.toLocaleString()}
                    </span>
                    <span className="text-pump-400">
                      ${project.targetAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-pump-400">Min:</span>
                    <span className="text-pump-300 ml-1">${project.minContribution}</span>
                  </div>
                  <div>
                    <span className="text-pump-400">Max:</span>
                    <span className="text-pump-300 ml-1">${project.maxContribution.toLocaleString()}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center text-xs text-pump-400">
                    <Shield className="w-3 h-3 mr-1" />
                    Escrow: {project.escrowAddress.slice(0, 10)}...{project.escrowAddress.slice(-6)}
                  </div>
                  <div className="text-xs text-pump-400">
                    Ends: {new Date(project.endDate).toLocaleDateString()}
                  </div>
                </div>

                <button
                  onClick={() => handleContribute(project.id)}
                  disabled={project.status !== 'active' || !contributionAmount}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                    project.status === 'active' && contributionAmount
                      ? 'pump-button'
                      : 'bg-pump-700 text-pump-400 cursor-not-allowed'
                  }`}
                >
                  {project.status === 'active'
                    ? contributionAmount
                      ? `Contribute ${contributionAmount} ${selectedCurrency}`
                      : 'Enter Amount'
                    : project.status === 'success'
                    ? 'Successfully Funded'
                    : project.status === 'failed'
                    ? 'Funding Failed'
                    : 'Pending'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Escrow Information */}
      <div className="glass-card p-8">
        <h3 className="text-2xl font-bold gradient-text mb-6 flex items-center">
          <Shield className="w-6 h-6 mr-2" />
          Escrow Security Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <h4 className="font-semibold text-pump-300 mb-2">Automatic Deployment</h4>
            <p className="text-sm text-pump-400">
              Tokens are automatically deployed to contributors when funding targets are met
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6 text-blue-400" />
            </div>
            <h4 className="font-semibold text-pump-300 mb-2">Secure Escrow</h4>
            <p className="text-sm text-pump-400">
              All contributions are held in audited smart contracts until deployment
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <AlertCircle className="w-6 h-6 text-red-400" />
            </div>
            <h4 className="font-semibold text-pump-300 mb-2">Refund Protection</h4>
            <p className="text-sm text-pump-400">
              Full refunds are issued automatically if funding targets are not met
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RaiseManager;