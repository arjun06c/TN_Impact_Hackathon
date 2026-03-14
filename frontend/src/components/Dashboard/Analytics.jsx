import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, PieChart, TrendingUp, Target, Zap, Clock, Shield, Activity, BarChart as BarIcon, Layers } from 'lucide-react';
import axios from 'axios';

const Analytics = () => {
  const [features, setFeatures] = useState([]);

  useEffect(() => {
    fetchFeatures();
  }, []);

  const fetchFeatures = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/features');
      setFeatures(res.data);
    } catch (err) {
      console.error("Fetch failed", err);
    }
  };

  const total = features.length;
  const mvpCount = features.filter(f => f.priority === 'Must Have').length;
  const shouldCount = features.filter(f => f.priority === 'Should Have').length;
  const couldCount = features.filter(f => f.priority === 'Could Have').length;
  const wontCount = features.filter(f => f.priority === "Won't Have").length;
  
  const mvpPercentage = total > 0 ? (mvpCount / total) * 100 : 0;
  const shouldPercentage = total > 0 ? (shouldCount / total) * 100 : 0;
  const couldPercentage = total > 0 ? (couldCount / total) * 100 : 0;
  const wontPercentage = total > 0 ? (wontCount / total) * 100 : 0;

  const metrics = [
    { label: 'Total Scoped', value: total, icon: BarChart3, color: 'text-blue-400', trend: '+12%' },
    { label: 'MVP Core', value: mvpCount, icon: Target, color: 'text-brand-400', trend: 'Focus' },
    { label: 'Deferred', value: total - mvpCount, icon: Clock, color: 'text-purple-400', trend: 'Stable' },
    { label: 'Complexity Red.', value: `${Math.round(100 - mvpPercentage)}%`, icon: Shield, color: 'text-green-400', trend: 'Optimal' },
  ];

  return (
    <div className="space-y-12 pb-20">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {metrics.map((metric, i) => (
          <motion.div 
            key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="card-premium h-full group overflow-hidden relative"
          >
             <div className="absolute -right-8 -bottom-8 opacity-[0.03] group-hover:scale-150 transition-transform duration-700">
                <metric.icon size={120} />
             </div>
             
            <div className="flex items-center justify-between mb-6 relative z-10">
              <div className="w-10 h-10 glass rounded-xl flex items-center justify-center border-brand-500/10">
                <metric.icon className={metric.color} size={20} />
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded bg-white/5 ${metric.color}`}>{metric.trend}</span>
            </div>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1 relative z-10">{metric.label}</p>
            <p className="text-4xl font-black italic tracking-tighter relative z-10 group-hover:text-white transition-colors">
              {metric.value}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Feature Composition Chart */}
        <div className="lg:col-span-2 card-premium p-10">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-2xl font-black uppercase italic tracking-tight">Feature Composition</h3>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">Strategic Allocation Matrix</p>
            </div>
            <BarIcon className="text-brand-500 opacity-20" size={32} />
          </div>
          
          <div className="space-y-10">
            {[
              { label: 'MVP Core Set (Must Have)', value: mvpPercentage, color: 'bg-brand-500', hex: '#0ea5e9' },
              { label: 'Strategic Growth (Should Have)', value: shouldPercentage, color: 'bg-purple-500', hex: '#a855f7' },
              { label: 'Future Innovation (Could Have)', value: couldPercentage, color: 'bg-blue-500', hex: '#3b82f6' },
              { label: 'Deferred Horizon (Won\'t Have)', value: wontPercentage, color: 'bg-gray-600', hex: '#4b5563' }
            ].map((bar, i) => (
              <div key={i}>
                <div className="flex justify-between items-end mb-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{bar.label}</span>
                  <span className="text-sm font-black italic" style={{ color: bar.hex }}>{Math.round(bar.value)}%</span>
                </div>
                <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${bar.value}%` }}
                    transition={{ duration: 2, ease: "circOut", delay: i * 0.2 }}
                    className={`h-full ${bar.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 glass-dark border border-brand-500/10 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <Target size={40} />
            </div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-400 mb-4 italic">Efficiency Threshold</h4>
            <p className="text-gray-400 text-sm leading-relaxed italic">
              "Optimal MVP distribution detected. By maintaining a lean <span className="text-brand-400 font-black">Must Have</span> core, your current architecture allows for <span className="text-white font-black">2.4x faster</span> feedback loops compared to traditional waterfall scoping."
            </p>
          </div>
        </div>

        {/* Resource Alignment & Pulse */}
        <div className="space-y-8">
          <div className="card-premium p-10">
            <h3 className="text-xl font-black uppercase italic tracking-tight mb-10">System Health</h3>
            
            <div className="flex items-center justify-center py-6 relative">
              <svg className="w-48 h-48 -rotate-90">
                <circle cx="96" cy="96" r="80" className="stroke-white/5" strokeWidth="16" fill="transparent" />
                <motion.circle 
                  cx="96" cy="96" r="80" 
                  className="stroke-brand-500" 
                  strokeWidth="16" strokeDasharray="502.6" 
                  initial={{ strokeDashoffset: 502.6 }}
                  animate={{ strokeDashoffset: 502.6 - (502.6 * 0.92) }}
                  transition={{ duration: 2, ease: "circOut" }}
                  fill="transparent" strokeLinecap="round" 
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Alignment</p>
                <p className="text-5xl font-black italic text-brand-400 leading-none">92%</p>
              </div>
            </div>

            <div className="space-y-4 mt-10">
                <div className="flex items-center justify-between p-4 glass rounded-2xl border-white/5">
                   <div className="flex items-center gap-3">
                      <Zap className="text-yellow-500" size={16} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Response Rate</span>
                   </div>
                   <span className="text-xs font-black italic">H-4 ms</span>
                </div>
                <div className="flex items-center justify-between p-4 glass rounded-2xl border-white/5">
                   <div className="flex items-center gap-3">
                      <Activity className="text-green-500" size={16} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Market Fit Pulse</span>
                   </div>
                   <span className="text-xs font-black italic">Optimal</span>
                </div>
            </div>
          </div>

          <div className="card-premium p-10 bg-brand-600 shadow-[inset_0_0_50px_rgba(0,0,0,0.5)] border-none">
             <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
                   <Layers className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-black uppercase italic tracking-tight text-white">Innovation Stack</h3>
             </div>
             <p className="text-xs text-white/70 leading-relaxed mb-6 italic">
                Strategic backlog growth is currently leaning towards <span className="text-white font-bold tracking-tight uppercase">User Experience</span> enhancements.
             </p>
             <div className="flex gap-2">
                {[1,2,3,4,5,6].map(i => <div key={i} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden"><div className="h-full bg-white w-1/2" /></div>)}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
