import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronRight, CheckCircle2, Clock, Map, Target, Users, Zap, X, ArrowUpRight } from 'lucide-react';

const SprintPlanner = () => {
  const [selectedSprint, setSelectedSprint] = useState(null);

  const sprints = [
    {
      id: 1,
      title: 'Sprint 1',
      subtitle: 'MVP Core Features',
      status: 'In Progress',
      progress: 65,
      duration: 'Oct 15 - Oct 29',
      team: 4,
      goals: 'Launch core authentication and dashboard stability.',
      items: [
        { name: 'User Authentication', status: 'Done', owner: 'JD' },
        { name: 'Dashboard Foundation', status: 'In Progress', owner: 'AR' },
        { name: 'Feature Management', status: 'To Do', owner: 'KL' }
      ]
    },
    {
      id: 2,
      title: 'Sprint 2',
      subtitle: 'Enhancements',
      status: 'Upcoming',
      progress: 0,
      duration: 'Oct 30 - Nov 13',
      team: 5,
      goals: 'Implement payment gateway and user profile customization.',
      items: [
        { name: 'Payment Gateway', status: 'To Do', owner: 'JD' },
        { name: 'Profile Settings', status: 'To Do', owner: 'AR' },
        { name: 'Export Options', status: 'To Do', owner: 'KL' }
      ]
    },
    {
      id: 3,
      title: 'Sprint 3',
      subtitle: 'Advanced Features',
      status: 'Planning',
      progress: 0,
      duration: 'Nov 14 - Nov 28',
      team: 3,
      goals: 'Deploy AI suggestions and mobile synchronization.',
      items: [
        { name: 'AI Suggestions', status: 'To Do', owner: 'JD' },
        { name: 'Dark Mode Pro', status: 'To Do', owner: 'AR' },
        { name: 'Mobile Sync', status: 'To Do', owner: 'KL' }
      ]
    }
  ];

  return (
    <div className="space-y-12 pb-20">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black italic uppercase tracking-tight">Execution Roadmap</h2>
          <p className="text-gray-400 text-sm font-medium">Strategic timeline for product evolution and delivery.</p>
        </div>
        <button className="btn-secondary py-3 px-6 text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2 border-brand-500/20 hover:bg-brand-500/10 active:scale-95 transition-all">
          <Map size={16} /> Global Timeline
        </button>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="absolute left-[33px] top-6 bottom-6 w-1 bg-gradient-to-b from-brand-500 via-brand-500/10 to-transparent hidden md:block rounded-full shadow-[0_0_15px_rgba(14,165,233,0.3)]" />

        <div className="space-y-16">
          {sprints.map((sprint, i) => (
            <motion.div 
              key={sprint.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative pl-20"
            >
              <div 
                className={`absolute left-0 top-0 w-16 h-16 rounded-[1.5rem] flex items-center justify-center z-10 transition-all ${
                  sprint.status === 'In Progress' ? 'bg-brand-600 shadow-[0_0_30px_rgba(14,165,233,0.5)] scale-110' : 'bg-white/5 border border-white/10'
                }`}
              >
                <span className="font-black text-2xl italic">{sprint.id}</span>
              </div>

              <div 
                onClick={() => setSelectedSprint(sprint)}
                className="card-premium relative group cursor-pointer hover:border-brand-500 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                   <ArrowUpRight size={20} className="text-brand-400" />
                </div>

                <div className="flex flex-col lg:flex-row justify-between gap-12">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <h3 className="text-2xl font-black uppercase tracking-tight italic group-hover:text-brand-400 transition-colors">{sprint.subtitle}</h3>
                      <span className={`text-[9px] px-3 py-1 rounded-lg font-black uppercase tracking-[0.2em] shadow-sm ${
                        sprint.status === 'In Progress' ? 'bg-brand-500 text-white animate-pulse' : 'bg-white/5 text-gray-500'
                      }`}>
                        {sprint.status}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mb-8 flex items-center gap-3 font-medium">
                      <Calendar size={16} className="text-brand-500" /> {sprint.duration} <span className="text-gray-700 italic">•</span> <span className="text-brand-500/60 uppercase text-xs tracking-widest font-bold">14 days cycle</span>
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {sprint.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-xs text-gray-300 font-bold uppercase tracking-wider bg-white/5 p-3 rounded-xl border border-white/5 group-hover:bg-brand-500/5 transition-colors">
                          <CheckCircle2 size={16} className={item.status === 'Done' ? 'text-brand-400' : 'text-gray-600'} />
                          {item.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:w-72 shrink-0 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/5 pt-8 lg:pt-0 lg:pl-10">
                    <div className="mb-4 flex justify-between items-end">
                      <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Execution Progress</span>
                      <span className="text-lg font-black italic">{sprint.progress}%</span>
                    </div>
                    <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden mb-6 p-0.5 border border-white/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${sprint.progress}%` }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full shadow-[0_0_10px_rgba(14,165,233,0.3)]"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-brand-500/50" /> 4/14 days
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={14} className="text-purple-500/50" /> {sprint.team} members
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Sprint Detail Modal */}
      <AnimatePresence>
        {selectedSprint && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedSprint(null)} className="absolute inset-0 bg-black/85 backdrop-blur-xl" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative w-full max-w-4xl glass-dark rounded-[3rem] border border-brand-500/20 p-12 shadow-2xl overflow-hidden"
            >
               <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-600 via-purple-600 to-brand-400" />
               <button onClick={() => setSelectedSprint(null)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors">
                  <X size={28} />
               </button>

               <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                  <div className="lg:col-span-3 space-y-10">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-brand-400 font-black italic tracking-widest text-sm uppercase">Roadmap Iteration</span>
                        <div className="h-0.5 w-12 bg-brand-500/20" />
                      </div>
                      <h2 className="text-5xl font-black uppercase italic tracking-tighter mb-4 leading-none">{selectedSprint.subtitle}</h2>
                      <div className="inline-flex items-center gap-4 bg-white/5 py-2 px-4 rounded-2xl border border-white/5">
                        <Calendar size={18} className="text-brand-400" />
                        <span className="text-sm font-bold text-gray-300 tracking-tight uppercase">{selectedSprint.duration}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-black uppercase text-gray-500 tracking-[0.3em] mb-4">Strategic Objective</h4>
                      <p className="text-lg text-gray-300 leading-relaxed italic border-l-4 border-brand-500 pl-6 bg-brand-500/[0.03] py-4 rounded-r-2xl">
                        "{selectedSprint.goals}"
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-black uppercase text-gray-500 tracking-[0.3em] mb-6">Execution Backlog</h4>
                      <div className="space-y-4">
                        {selectedSprint.items.map((item, idx) => (
                           <div key={idx} className="flex items-center justify-between p-5 glass rounded-[1.5rem] border-white/5 hover:border-brand-500/30 transition-all group">
                              <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.status === 'Done' ? 'bg-green-500/10 text-green-400' : 'bg-brand-500/10 text-brand-400'}`}>
                                   <CheckCircle2 size={18} />
                                </div>
                                <span className="font-bold text-sm tracking-tight group-hover:text-white transition-colors uppercase">{item.name}</span>
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest px-3 py-1 bg-white/5 rounded-lg border border-white/5">{item.owner}</span>
                                <div className={`w-2 h-2 rounded-full ${item.status === 'Done' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-brand-500 animate-pulse'}`} />
                              </div>
                           </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-2 space-y-8 h-full flex flex-col pt-12">
                     <div className="flex-1 p-8 rounded-[2rem] bg-gradient-to-br from-brand-600/10 to-transparent border border-brand-500/10 shadow-inner">
                        <div className="flex items-center gap-3 mb-8">
                           <Target className="text-brand-400" size={24} />
                           <h4 className="font-black text-xs uppercase tracking-[0.2em]">Efficiency KPIs</h4>
                        </div>
                        
                        <div className="space-y-8">
                           <div>
                              <div className="flex justify-between items-end mb-3">
                                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Velocity Burn</span>
                                <span className="text-sm font-black italic">{selectedSprint.progress}% Complete</span>
                              </div>
                              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/10">
                                <div className="h-full bg-brand-500" style={{ width: `${selectedSprint.progress}%` }} />
                              </div>
                           </div>

                           <div className="grid grid-cols-2 gap-4">
                              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                 <Users className="text-purple-400 mb-2" size={16} />
                                 <p className="text-[9px] font-black text-gray-500 uppercase mb-1">Squad Size</p>
                                 <p className="text-xl font-black italic">{selectedSprint.team} Units</p>
                              </div>
                              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                 <Zap className="text-yellow-400 mb-2" size={16} />
                                 <p className="text-[9px] font-black text-gray-500 uppercase mb-1">Iteration</p>
                                 <p className="text-xl font-black italic">V{selectedSprint.id}.0</p>
                              </div>
                           </div>

                           <div className="p-6 rounded-2xl bg-brand-500/5 border border-brand-500/10">
                              <h5 className="text-[9px] font-black text-brand-400 uppercase tracking-widest mb-2">Sprint Health</h5>
                              <p className="text-xs text-gray-400 leading-relaxed italic">
                                Performance is within <span className="text-brand-400 font-bold">12% variance</span> of the projected timeline. No critical blockers detected in backlog.
                              </p>
                           </div>
                        </div>
                     </div>

                     <button className="w-full py-5 btn-primary font-black uppercase tracking-[0.2em] shadow-2xl shadow-brand-500/30 active:scale-95 transition-all text-xs">
                        Optimize Resources
                     </button>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SprintPlanner;
