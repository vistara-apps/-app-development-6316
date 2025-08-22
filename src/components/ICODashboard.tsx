import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Clock, Target } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const ICODashboard: React.FC = () => {
  const [icoData, setIcoData] = useState({
    totalRaised: 2847250,
    targetAmount: 5000000,
    participants: 1247,
    timeLeft: {
      days: 12,
      hours: 8,
      minutes: 34,
      seconds: 22
    },
    currentPrice: 0.125,
    nextPrice: 0.150
  });

  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const progressPercentage = (icoData.totalRaised / icoData.targetAmount) * 100;

  useEffect(() => {
    const timer = setInterval(() => {
      setIcoData(prev => {
        const newSeconds = prev.timeLeft.seconds - 1;
        if (newSeconds >= 0) {
          return {
            ...prev,
            timeLeft: { ...prev.timeLeft, seconds: newSeconds }
          };
        }
        
        const newMinutes = prev.timeLeft.minutes - 1;
        if (newMinutes >= 0) {
          return {
            ...prev,
            timeLeft: { ...prev.timeLeft, minutes: newMinutes, seconds: 59 }
          };
        }
        
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handlePurchase = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const statsCards = [
    {
      title: 'Total Raised',
      value: `$${icoData.totalRaised.toLocaleString()}`,
      icon: TrendingUp,
      color: 'text-green-400'
    },
    {
      title: 'Participants',
      value: icoData.participants.toLocaleString(),
      icon: Users,
      color: 'text-blue-400'
    },
    {
      title: 'Current Price',
      value: `$${icoData.currentPrice}`,
      icon: Target,
      color: 'text-pump-400'
    },
    {
      title: 'Time Left',
      value: `${icoData.timeLeft.days}d ${icoData.timeLeft.hours}h`,
      icon: Clock,
      color: 'text-orange-400'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="glass-card p-8 text-center">
        <motion.h2 
          className="text-4xl font-bold gradient-text mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          PUMP Token ICO
        </motion.h2>
        <p className="text-pump-200 text-lg mb-8">
          Join the future of decentralized finance with our innovative staking and reward system
        </p>
        
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-pump-300 mb-2">
            <span>Progress: {progressPercentage.toFixed(1)}%</span>
            <span>Target: ${icoData.targetAmount.toLocaleString()}</span>
          </div>
          <div className="w-full bg-pump-800 rounded-full h-4">
            <motion.div
              className="progress-bar h-4 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Countdown Timer */}
        <div className="grid grid-cols-4 gap-4 mb-8 max-w-md mx-auto">
          {Object.entries(icoData.timeLeft).map(([unit, value]) => (
            <div key={unit} className="glass-card p-3">
              <div className="text-2xl font-bold text-pump-300">{value}</div>
              <div className="text-xs uppercase text-pump-400">{unit}</div>
            </div>
          ))}
        </div>

        {!paid ? (
          <button 
            onClick={handlePurchase}
            className="pump-button text-xl px-8 py-4"
          >
            Purchase PUMP Tokens - $5
          </button>
        ) : (
          <div className="space-y-4">
            <div className="text-green-400 text-lg font-semibold">
              ✅ Payment Successful! You can now access premium features.
            </div>
            <div className="glass-card p-6 max-w-md mx-auto">
              <h3 className="text-xl font-bold text-pump-300 mb-4">Your ICO Access</h3>
              <div className="space-y-2 text-left">
                <div className="flex justify-between">
                  <span>Contribution Limit:</span>
                  <span className="text-pump-300">Unlimited</span>
                </div>
                <div className="flex justify-between">
                  <span>Early Bird Bonus:</span>
                  <span className="text-green-400">+15%</span>
                </div>
                <div className="flex justify-between">
                  <span>Staking Access:</span>
                  <span className="text-pump-300">All Tiers</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <Icon className={`w-8 h-8 ${stat.color}`} />
                <div className="text-right">
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-pump-400">{stat.title}</div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Price Tiers */}
      <div className="glass-card p-8">
        <h3 className="text-2xl font-bold gradient-text mb-6">Price Tiers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 border-green-400/50">
            <div className="text-center">
              <div className="text-lg font-semibold text-green-400 mb-2">Current Tier</div>
              <div className="text-3xl font-bold">${icoData.currentPrice}</div>
              <div className="text-pump-400">per PUMP token</div>
            </div>
          </div>
          <div className="glass-card p-6">
            <div className="text-center">
              <div className="text-lg font-semibold text-pump-400 mb-2">Next Tier</div>
              <div className="text-3xl font-bold">${icoData.nextPrice}</div>
              <div className="text-pump-400">per PUMP token</div>
            </div>
          </div>
          <div className="glass-card p-6">
            <div className="text-center">
              <div className="text-lg font-semibold text-pump-400 mb-2">Final Tier</div>
              <div className="text-3xl font-bold">$0.200</div>
              <div className="text-pump-400">per PUMP token</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ICODashboard;