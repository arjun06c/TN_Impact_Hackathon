import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Clock, 
  Terminal, 
  ChevronRight, 
  Zap, 
  ArrowUpRight,
  MessageSquare,
  ListTodo,
  Rocket,
  Repeat
} from 'lucide-react';

const Overview = () => {
  const stats = [
    { label: 'Total Features', value: '24', icon: Terminal, color: 'text-blue-400', bg: 'bg-blue-500/10', path: '/dashboard/features' },
    { label: 'MVP Scope', value: '8', icon: Zap, color: 'text-brand-400', bg: 'bg-brand-500/10', path: '/dashboard/mvp' },
    { label: 'Development Progress', value: '45%', icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/10', path: '/dashboard/sprints' },
    { label: 'Team Velocity', value: '12 pts', icon: Clock, color: 'text-purple-400', bg: 'bg-purple-500/10', path: '/dashboard/analytics' },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Link key={i} to={stat.path}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(14, 165, 233, 0.2)' }}
              className="card-premium h-full group"
            >
              <div className={`${stat.bg} ${stat.color} w-10 h-10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <stat.icon size={20} />
              </div>
              <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </motion.div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="card-premium">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Zap size={18} className="text-brand-400" />
              Visual MVP Workflow
            </h3>
            
            <div className="relative py-12 px-4">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2 hidden md:block" />
              <div className="flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
                {[
                  { title: 'Core Problem', icon: MessageSquare },
                  { title: 'Prioritize', icon: ListTodo },
                  { title: 'Build MVP', icon: Rocket },
                  { title: 'Iterate', icon: Repeat }
                ].map((step, i) => (
                  <div key={i} className="flex flex-col items-center text-center group">
                    <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mb-4 group-hover:bg-brand-500/20 transition-all border border-brand-500/20 shadow-lg shadow-brand-500/5 group-hover:scale-110">
                      <step.icon size={24} className="text-brand-400" />
                    </div>
                    <span className="font-bold text-sm tracking-wide">{step.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to="/dashboard/mvp" className="card-premium group cursor-pointer overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <h4 className="font-bold mb-2">Automated MVP Generator</h4>
                <p className="text-sm text-gray-400 mb-4">Let our engine extract the core value proposition and define your MVP scope.</p>
                <div className="flex items-center gap-2 text-brand-400 text-sm font-medium">
                  Try Generator <ArrowUpRight size={14} />
                </div>
              </div>
            </Link>

            <Link to="/dashboard/features" className="card-premium group cursor-pointer overflow-hidden relative">
               <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
               <div className="relative z-10">
                <h4 className="font-bold mb-2">Feature Prioritization</h4>
                <p className="text-sm text-gray-400 mb-4">Map your backlog into high-impact delivery columns using Agile framework.</p>
                <div className="flex items-center gap-2 text-purple-400 text-sm font-medium">
                  Open Manager <ArrowUpRight size={14} />
                </div>
              </div>
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-premium h-full">
            <h3 className="text-lg font-bold mb-6">Recent Feedback</h3>
            <div className="space-y-4">
              {[
                { user: 'Alex', msg: 'The MVP works well. Add notifications.', status: 'Feature Request' },
                { user: 'Sarah', msg: 'Login flow is very smooth. Good job.', status: 'Positive' },
                { user: 'Mike', msg: 'Need a way to export analytics.', status: 'Pending' }
              ].map((fb, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-brand-500/30 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-xs uppercase tracking-wider text-gray-400">{fb.user}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20">{fb.status}</span>
                  </div>
                  <p className="text-sm text-gray-200 line-clamp-2">{fb.msg}</p>
                </div>
              ))}
            </div>
            <Link to="/dashboard/feedback" className="w-full mt-6 py-2 text-sm text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-2">
              View All <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
