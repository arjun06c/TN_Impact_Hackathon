import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, User, Send, Star, Quote, X, PlusCircle, CheckCircle, ShieldCheck, UserCheck, ArrowUpRight } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FeedbackSystem = () => {
  const [feedback, setFeedback] = useState([]);
  const [formData, setFormData] = useState({ user: '', message: '', suggestion: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/feedback');
      setFeedback(res.data);
    } catch (err) {
      console.error("Feedback fetch failed", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.message) return;

    setIsSubmitting(true);
    try {
      const res = await axios.post('http://localhost:5000/api/feedback', formData);
      setFeedback([res.data, ...feedback]);
      setFormData({ user: '', message: '', suggestion: '' });
    } catch (err) {
      console.error("Submit failed", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const convertToFeature = async (fb) => {
    try {
      const newFeature = {
        name: fb.suggestion || `Feature from ${fb.user}`,
        description: fb.message,
        priority: 'Could Have',
        estimatedTime: '3 days',
        dependencies: 'None'
      };
      await axios.post('http://localhost:5000/api/features', newFeature);
      setSelectedFeedback(null);
      alert("Success! Feedback has been promoted to a feature in the backlog.");
      navigate('/dashboard/features');
    } catch (err) {
      console.error("Convert failed", err);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20">
      <div className="lg:col-span-5">
        <div className="card-premium sticky top-8 border-brand-500/10 shadow-2xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-brand-500/10 rounded-2xl flex items-center justify-center text-brand-400">
              <MessageSquare size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-black uppercase italic tracking-tighter">Insights Hub</h2>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mt-1">Direct User Channel</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-10 font-medium italic">"Gather high-velocity feedback to iterate with precision."</p>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3">Identity</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-500" size={18} />
                  <input 
                    type="text" value={formData.user}
                    onChange={(e) => setFormData({...formData, user: e.target.value})}
                    className="w-full bg-[#030712] border border-white/10 rounded-2xl pl-14 pr-6 py-4 focus:outline-none focus:border-brand-500 transition-all font-bold placeholder:text-gray-700"
                    placeholder="e.g. Alex Henderson"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3">Perspective</label>
                <textarea 
                  required value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows="4"
                  className="w-full bg-[#030712] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-500 transition-all font-medium italic resize-none"
                  placeholder="Share your experience..."
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3">Suggested Iteration</label>
                <input 
                  type="text" value={formData.suggestion}
                  onChange={(e) => setFormData({...formData, suggestion: e.target.value})}
                  className="w-full bg-[#030712] border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-500 transition-all font-bold tracking-tight"
                  placeholder="e.g. OAuth Integration"
                />
              </div>
            </div>
            <button 
              type="submit" disabled={isSubmitting}
              className="w-full btn-primary py-5 rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-brand-600/20 active:scale-95 transition-all"
            >
              {isSubmitting ? 'Transmitting...' : <><Send size={16} /> Transmit Insight</>}
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-7 space-y-6">
        <div className="flex items-center justify-between mb-4 px-2">
            <h3 className="text-xl font-black uppercase tracking-tight italic">Feedback Stream</h3>
            <span className="text-[10px] font-black bg-white/5 px-2 py-1 rounded border border-white/5 uppercase text-gray-500 tracking-widest">{feedback.length} Entries</span>
        </div>
        <AnimatePresence initial={false}>
          {feedback.map((item, i) => (
            <motion.div 
              key={item._id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, delay: i * 0.1 }}
              onClick={() => setSelectedFeedback(item)}
              className="p-8 glass rounded-[2.5rem] border border-white/5 relative overflow-hidden group cursor-pointer hover:border-brand-500/50 transition-all hover:bg-white/[0.02]"
            >
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-all">
                <ArrowUpRight size={20} className="text-brand-400" />
              </div>
              
              <Quote className="absolute -right-6 -top-6 text-white/[0.03] rotate-12 group-hover:text-brand-500/[0.05] transition-colors" size={160} />
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center text-white font-black italic shadow-lg shadow-brand-500/20">
                    {item.user ? item.user[0].toUpperCase() : 'U'}
                  </div>
                  <div>
                    <h4 className="font-black text-sm uppercase tracking-tight">{item.user || 'Anonymous'}</h4>
                    <p className="text-[9px] text-brand-400 uppercase tracking-[0.3em] font-black">Strategic Beta Contributor</p>
                  </div>
                </div>
                
                <p className="text-gray-300 leading-relaxed italic text-lg line-clamp-2">"{item.message}"</p>
                
                <div className="mt-8 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-brand-500/60">
                    {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                  </div>
                  {item.suggestion && (
                    <div className="text-[9px] font-black px-4 py-2 bg-brand-500/10 text-brand-400 rounded-full border border-brand-500/20 uppercase tracking-widest">
                      Innovation: {item.suggestion}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Feedback Detail Modal */}
      <AnimatePresence>
        {selectedFeedback && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedFeedback(null)} className="absolute inset-0 bg-black/90 backdrop-blur-2xl" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative w-full max-w-2xl glass-dark rounded-[3.5rem] border border-white/10 p-12 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-brand-500" />
              <button onClick={() => setSelectedFeedback(null)} className="absolute top-8 right-8 text-gray-500 hover:text-white transition-colors">
                <X size={28} />
              </button>

              <div className="flex items-center gap-6 mb-12">
                 <div className="w-20 h-20 rounded-[2rem] bg-brand-600/20 border border-brand-500/20 flex items-center justify-center text-brand-400 text-3xl font-black italic">
                   {selectedFeedback.user ? selectedFeedback.user[0].toUpperCase() : 'U'}
                 </div>
                 <div>
                   <h3 className="text-4xl font-black uppercase italic tracking-tighter">{selectedFeedback.user || 'Contributor'}</h3>
                   <div className="flex items-center gap-4 mt-2">
                     <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-brand-400">
                       <UserCheck size={14} /> Verified User
                     </span>
                     <span className="w-1 h-1 bg-gray-600 rounded-full" />
                     <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-purple-400">
                       <ShieldCheck size={14} /> Beta Phase
                     </span>
                   </div>
                 </div>
              </div>

              <div className="space-y-10">
                <div>
                  <h4 className="text-[10px] font-black uppercase text-gray-500 tracking-[0.3em] mb-4">Sentiment Evaluation</h4>
                  <div className="p-8 glass rounded-[2.5rem] border-white/5 bg-white/[0.01]">
                    <p className="text-xl text-gray-200 leading-relaxed italic">
                      "{selectedFeedback.message}"
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                   <div className="p-6 glass rounded-3xl border-white/5">
                     <h5 className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-3">Proposed Utility</h5>
                     <p className="text-brand-400 font-bold uppercase tracking-tight truncate">{selectedFeedback.suggestion || 'Legacy Observation'}</p>
                   </div>
                   <div className="p-6 glass rounded-3xl border-white/5">
                     <h5 className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-3">Confidence Score</h5>
                     <div className="flex items-center gap-1 text-yellow-500">
                        <Star size={16} fill="currentColor" />
                        <Star size={16} fill="currentColor" />
                        <Star size={16} fill="currentColor" />
                        <Star size={16} fill="currentColor" />
                        <Star size={16} fill="currentColor" className="opacity-30" />
                     </div>
                   </div>
                </div>

                <div className="pt-6 flex gap-4">
                  <button 
                    onClick={() => convertToFeature(selectedFeedback)}
                    className="flex-1 flex items-center justify-center gap-3 bg-brand-600 hover:bg-brand-500 text-white py-5 rounded-3xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-xl shadow-brand-600/20 active:scale-95"
                  >
                    <PlusCircle size={20} /> Promote to Feature
                  </button>
                  <button className="px-10 flex items-center justify-center gap-3 glass hover:bg-white/10 text-white rounded-3xl font-black uppercase tracking-[0.2em] text-xs transition-all border-white/10 active:scale-95">
                    <CheckCircle size={20} /> Resolve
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

export default FeedbackSystem;
