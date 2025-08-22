import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Calendar, TrendingUp, Star } from 'lucide-react';

interface StakingTier {
  id: string;
  name: string;
  duration: number;
  apy: number;
  minStake: number;
  maxStake: number;
  color: string;
  glowClass: string;
  benefits: string[];
}

const StakingTiers: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState<string>('');
  const [stakeAmount, setStakeAmount] = useState('');

  const stakingTiers: StakingTier[] = [
    {
      id: 'bronze',
      name: 'Bronze Tier',
      duration: 7,
      apy: 12,
      minStake: 100,
      maxStake: 1000,
      color: 'from-orange-600 to-orange-800',
      glowClass: 'tier-glow-bronze',
      benefits: ['Base APY rewards', 'Early access to new features', 'Community voting rights']
    },
    {
      id: 'silver',
      name: 'Silver Tier',
      duration: 30,
      apy: 25,
      minStake: 1000,
      maxStake: 10000,
      color: 'from-gray-400 to-gray-600',
      glowClass: 'tier-glow-silver',
      benefits: ['Enhanced APY rewards', 'Priority customer support', 'Exclusive airdrops', 'Advanced analytics']
    },
    {
      id: 'gold',
      name: 'Gold Tier',
      duration: 90,
      apy: 45,
      minStake: 10000,
      maxStake: 100000,
      color: 'from-yellow-400 to-yellow-600',
      glowClass: 'tier-glow-gold',
      benefits: ['Maximum APY rewards', 'VIP support', 'All airdrops', 'Governance proposals', 'Beta access']
    }
  ];

  const handleStake = (tierId: string) => {
    if (!stakeAmount || parseFloat(stakeAmount) <= 0) return;
    
    setSelectedTier(tierId);
    // Here you would integrate with smart contract staking logic
    console.log(`Staking ${stakeAmount} PUMP tokens in ${tierId} tier`);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold gradient-text mb-4">PUMP Staking Tiers</h2>
        <p className="text-pump-200 text-lg">
          Lock your PUMP tokens and earn rewards based on your commitment level
        </p>
      </div>

      {/* Staking Input */}
      <div className="glass-card p-6 max-w-md mx-auto">
        <h3 className="text-xl font-bold text-pump-300 mb-4">Stake Amount</h3>
        <div className="space-y-4">
          <input
            type="number"
            placeholder="Enter PUMP tokens to stake"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-pump-800/50 border border-pump-600 text-white placeholder-pump-400 focus:outline-none focus:border-pump-400"
          />
          <div className="text-sm text-pump-400">
            Your PUMP Balance: 5,000 PUMP
          </div>
        </div>
      </div>

      {/* Staking Tiers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stakingTiers.map((tier, index) => (
          <motion.div
            key={tier.id}
            className={`glass-card p-6 ${tier.glowClass} cursor-pointer transition-all duration-300 hover:scale-105`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            onClick={() => handleStake(tier.id)}
          >
            <div className={`bg-gradient-to-r ${tier.color} p-4 rounded-lg mb-6`}>
              <div className="flex items-center justify-between text-white">
                <div>
                  <h3 className="text-xl font-bold">{tier.name}</h3>
                  <div className="flex items-center space-x-2 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{tier.duration} days lock</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{tier.apy}%</div>
                  <div className="text-sm">APY</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-pump-400">Min Stake:</span>
                <span className="text-pump-300">{tier.minStake.toLocaleString()} PUMP</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-pump-400">Max Stake:</span>
                <span className="text-pump-300">{tier.maxStake.toLocaleString()} PUMP</span>
              </div>

              <div className="border-t border-pump-600 pt-4">
                <h4 className="text-pump-300 font-semibold mb-2 flex items-center">
                  <Star className="w-4 h-4 mr-2" />
                  Benefits
                </h4>
                <ul className="space-y-1">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="text-sm text-pump-400 flex items-start">
                      <span className="text-pump-500 mr-2">•</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                disabled={!stakeAmount || parseFloat(stakeAmount) < tier.minStake}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                  stakeAmount && parseFloat(stakeAmount) >= tier.minStake
                    ? 'pump-button'
                    : 'bg-pump-700 text-pump-400 cursor-not-allowed'
                }`}
              >
                {stakeAmount && parseFloat(stakeAmount) >= tier.minStake
                  ? `Stake ${stakeAmount} PUMP`
                  : `Min: ${tier.minStake} PUMP`}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Active Stakes */}
      <div className="glass-card p-8">
        <h3 className="text-2xl font-bold gradient-text mb-6">Your Active Stakes</h3>
        <div className="space-y-4">
          <div className="glass-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-pump-300">Silver Tier Stake</div>
                <div className="text-sm text-pump-400">2,500 PUMP • 23 days remaining</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-green-400">+125 PUMP</div>
                <div className="text-sm text-pump-400">Rewards earned</div>
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full bg-pump-800 rounded-full h-2">
                <div className="bg-gradient-to-r from-gray-400 to-gray-600 h-2 rounded-full" style={{ width: '23%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StakingTiers;