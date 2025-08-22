import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { TrendingUp, PieChart as PieChartIcon, BarChart3, Activity } from 'lucide-react';

const TokenMetrics: React.FC = () => {
  const distributionData = [
    { name: 'ICO Sale', value: 40, color: '#0ea5e9' },
    { name: 'Team & Advisors', value: 20, color: '#38bdf8' },
    { name: 'Ecosystem Fund', value: 15, color: '#7dd3fc' },
    { name: 'Liquidity Pool', value: 10, color: '#bae6fd' },
    { name: 'Marketing', value: 8, color: '#e0f2fe' },
    { name: 'Reserve', value: 7, color: '#f0f9ff' }
  ];

  const priceHistoryData = [
    { date: 'Jan', price: 0.10 },
    { date: 'Feb', price: 0.12 },
    { date: 'Mar', price: 0.15 },
    { date: 'Apr', price: 0.18 },
    { date: 'May', price: 0.22 },
    { date: 'Jun', price: 0.28 },
    { date: 'Jul', price: 0.35 },
  ];

  const stakingData = [
    { tier: '7 Days', locked: 150000, apy: 12 },
    { tier: '30 Days', locked: 450000, apy: 25 },
    { tier: '90 Days', locked: 900000, apy: 45 },
  ];

  const metrics = [
    {
      title: 'Total Supply',
      value: '100,000,000',
      unit: 'PUMP',
      icon: TrendingUp,
      color: 'text-pump-400'
    },
    {
      title: 'Circulating Supply',
      value: '25,000,000',
      unit: 'PUMP',
      icon: Activity,
      color: 'text-green-400'
    },
    {
      title: 'Market Cap',
      value: '$8,750,000',
      unit: 'USD',
      icon: BarChart3,
      color: 'text-blue-400'
    },
    {
      title: 'Total Staked',
      value: '1,500,000',
      unit: 'PUMP',
      icon: PieChartIcon,
      color: 'text-purple-400'
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold gradient-text mb-4">Token Metrics</h2>
        <p className="text-pump-200 text-lg">
          Comprehensive analytics and distribution data for PUMP token
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.title}
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <Icon className={`w-8 h-8 ${metric.color}`} />
                <div className="text-right">
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <div className="text-sm text-pump-400">{metric.unit}</div>
                </div>
              </div>
              <div className="text-pump-300 font-semibold">{metric.title}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Token Distribution Pie Chart */}
        <motion.div
          className="glass-card p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl font-bold text-pump-300 mb-4">Token Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={distributionData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {distributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Price History Line Chart */}
        <motion.div
          className="glass-card p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-xl font-bold text-pump-300 mb-4">Price History</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={priceHistoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1e293b', 
                  border: '1px solid #334155',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#0ea5e9" 
                strokeWidth={3}
                dot={{ fill: '#0ea5e9', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Staking Analytics */}
      <motion.div
        className="glass-card p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <h3 className="text-xl font-bold text-pump-300 mb-4">Staking Analytics</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={stakingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="tier" stroke="#94a3b8" />
            <YAxis yAxisId="left" orientation="left" stroke="#94a3b8" />
            <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1e293b', 
                border: '1px solid #334155',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Bar yAxisId="left" dataKey="locked" fill="#0ea5e9" name="Locked Tokens" />
            <Line yAxisId="right" dataKey="apy" stroke="#38bdf8" name="APY %" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Tokenomics Details */}
      <div className="glass-card p-8">
        <h3 className="text-2xl font-bold gradient-text mb-6">Tokenomics Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-pump-300">Release Schedule</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-pump-400">Genesis:</span>
                <span className="text-pump-300">25% (25M PUMP)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-pump-400">Year 1:</span>
                <span className="text-pump-300">35% (35M PUMP)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-pump-400">Year 2:</span>
                <span className="text-pump-300">25% (25M PUMP)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-pump-400">Year 3:</span>
                <span className="text-pump-300">15% (15M PUMP)</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-pump-300">Utility Features</h4>
            <div className="space-y-2 text-sm text-pump-400">
              <div>• Governance voting rights</div>
              <div>• Staking rewards mechanism</div>
              <div>• ICO participation access</div>
              <div>• Fee discounts on platform</div>
              <div>• Premium feature unlocks</div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-pump-300">Burning Mechanism</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-pump-400">Quarterly Burn:</span>
                <span className="text-pump-300">0.5% Supply</span>
              </div>
              <div className="flex justify-between">
                <span className="text-pump-400">Total Burned:</span>
                <span className="text-red-400">500,000 PUMP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-pump-400">Next Burn:</span>
                <span className="text-pump-300">Feb 15, 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenMetrics;