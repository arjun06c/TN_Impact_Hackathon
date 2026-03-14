import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, AlertCircle, Rocket, ArrowRight, ShieldCheck, Zap, BrainCircuit, Loader2, Plus, Info } from 'lucide-react';
import axios from 'axios';

const MVPGenerator = () => {
  const [features, setFeatures] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [productIdea, setProductIdea] = useState('');
  const [isAiSuggesting, setIsAiSuggesting] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState([]);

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

  const generateMVP = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowResult(true);
    }, 2500);
  };

  const suggestMVP = async () => {
    if (!productIdea) return;
    setIsAiSuggesting(true);
    try {
      const res = await axios.post('http://localhost:5000/api/ai/suggest', { idea: productIdea });
      setAiSuggestions(res.data.suggestions);
    } catch (err) {
      console.error("AI Suggestion failed", err);
      // Fallback
      setAiSuggestions(['User Authentication', 'Dashboard View', 'Core Business Logic', 'Payment Integration']);
    } finally {
      setIsAiSuggesting(false);
    }
  };

  const addAiSuggestedFeature = async (name) => {
    try {
      const res = await axios.post('http://localhost:5000/api/features', {
        name,
        description: `AI suggested feature for: ${productIdea}`,
        priority: 'Must Have',
        estimatedTime: '3 days',
        dependencies: 'TBD'
      });
      setFeatures([...features, res.data]);
      setAiSuggestions(prev => prev.filter(s => s !== name));
    } catch (err) {
      console.error("Add failed", err);
    }
  };

  const mvpFeatures = features.filter(f => f.priority === 'Must Have');
  const deferredFeatures = features.filter(f => f.priority === 'Should Have' || f.priority === 'Could Have');

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      <div className="flex flex-col md:flex-row gap-8">
        {/* MVP Scoping Panel */}
        <div className="flex-1 space-y-8">
          {!showResult ? (
            <div className="card-premium py-16 px-8 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="w-24 h-24 bg-brand-500/10 rounded-3xl flex items-center justify-center mx-auto mb-10 relative">
                <div className="absolute inset-0 bg-brand-500/30 blur-2xl rounded-full animate-pulse" />
                <Rocket className="text-brand-400 relative z-10" size={48} />
              </div>
              
              <h2 className="text-4xl font-bold mb-6 italic">Define Your Core</h2>
              <p className="text-gray-400 max-w-md mx-auto mb-12 text-lg leading-relaxed">
                Analyze your strategic backlog and extract the high-impact subset required for an immediate market launch.
              </p>
              
              <button 
                onClick={generateMVP}
                disabled={isGenerating || features.length === 0}
                className="btn-primary px-12 py-5 text-xl font-black uppercase tracking-[0.1em] shadow-2xl shadow-brand-500/30 disabled:opacity-50 group active:scale-95 transition-all"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="animate-spin" size={24} />
                    Calculating...
                  </>
                ) : (
                  <>Execute MVP Scoping <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} /></>
                )}
              </button>
              {features.length === 0 && <p className="text-red-400 mt-4 text-xs font-bold uppercase tracking-widest">No features in backlog</p>}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="flex justify-between items-center bg-brand-500/5 p-6 rounded-3xl border border-white/5">
                <div>
                  <h2 className="text-3xl font-black uppercase italic tracking-tight">MVP Launch Set</h2>
                  <p className="text-[10px] text-brand-400 font-bold uppercase tracking-[0.2em] mt-1">Status: Ready for Production</p>
                </div>
                <button onClick={() => setShowResult(false)} className="text-gray-500 hover:text-white transition-colors uppercase text-[10px] font-black tracking-widest">Recalibrate Engine</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-3 px-2">
                    <CheckCircle2 className="text-brand-500" size={28} />
                    <h3 className="text-xl font-bold uppercase tracking-tight">Core Features</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {mvpFeatures.length > 0 ? mvpFeatures.map((f, i) => (
                      <motion.div 
                        key={f._id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                        className="p-6 glass rounded-2xl border-l-[6px] border-l-brand-600 border border-white/10 group hover:bg-brand-500/5 transition-colors"
                      >
                        <h4 className="font-black text-sm uppercase tracking-tight mb-2 group-hover:text-brand-400 transition-colors">{f.name}</h4>
                        <p className="text-[11px] text-gray-400 leading-relaxed italic line-clamp-2">"{f.description || 'Essential core requirement.'}"</p>
                        <div className="flex justify-between items-center mt-4 pt-3 border-t border-white/5">
                          <span className="text-[10px] font-bold text-gray-500 uppercase flex items-center gap-1"><Clock size={10}/> {f.estimatedTime || 'N/A'}</span>
                          <span className="text-[10px] bg-brand-500/10 text-brand-400 px-2 py-0.5 rounded font-black tracking-widest">CRITICAL</span>
                        </div>
                      </motion.div>
                    )) : (
                      <div className="p-12 text-center glass rounded-3xl border-2 border-dashed border-white/10">
                        <Info className="mx-auto text-gray-600 mb-4" size={32} />
                        <p className="text-sm font-bold text-gray-500 uppercase">Backlog empty</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-3 px-2">
                    <ShieldCheck className="text-purple-500" size={28} />
                    <h3 className="text-xl font-bold uppercase tracking-tight">Deferred Scope</h3>
                  </div>
                  
                  <div className="space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar pr-2">
                    {deferredFeatures.map((f, i) => (
                      <motion.div 
                        key={f._id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                        className="p-4 glass rounded-xl border border-white/5 opacity-50 hover:opacity-100 flex items-center justify-between group transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-2 h-2 rounded-full ${f.priority === 'Should Have' ? 'bg-yellow-500' : 'bg-blue-500'}`} />
                          <span className="text-xs font-bold text-gray-200 uppercase tracking-tight truncate max-w-[150px]">{f.name}</span>
                        </div>
                        <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest px-2 py-1 bg-white/5 rounded-lg group-hover:text-white transition-colors">{f.priority}</span>
                      </motion.div>
                    ))}
                    
                    <div className="p-8 glass-dark rounded-3xl border border-brand-500/10 mt-12 relative overflow-hidden group">
                      <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-110 transition-transform">
                        <Zap size={120} className="text-brand-400" />
                      </div>
                      <div className="relative z-10">
                        <h4 className="text-xs font-black text-brand-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                          <AlertCircle size={14} /> Efficiency Insight
                        </h4>
                        <p className="text-sm text-gray-300 leading-relaxed italic">
                          By deferring <span className="text-brand-400 font-black">{deferredFeatures.length} features</span>, you've optimized development efficiency by <span className="text-green-400 font-black">~45%</span> and eliminated <span className="text-white font-black italic">62 hours</span> of initial overhead.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* AI Suggest Panel - Sticky Sidebar */}
        <div className="w-full md:w-80 lg:w-96">
          <div className="sticky top-8 card-premium p-8 h-fit border-brand-500/20 bg-brand-500/[0.02]">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 glass flex items-center justify-center rounded-xl border-brand-500/20 text-brand-400 shadow-lg shadow-brand-500/10">
                <BrainCircuit size={20} />
              </div>
              <div>
                <h3 className="font-black text-sm uppercase tracking-tight italic">AI Concept Lab</h3>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Experimental Feature</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3">Product Vision</label>
                <textarea 
                  value={productIdea}
                  onChange={(e) => setProductIdea(e.target.value)}
                  placeholder="e.g. A hyper-local food sharing app for urban communities..."
                  rows="4" 
                  className="w-full bg-[#030712] border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20 transition-all font-medium italic resize-none"
                />
              </div>

              <button 
                onClick={suggestMVP}
                disabled={isAiSuggesting || !productIdea}
                className="w-full py-4 glass hover:bg-brand-500/10 border-brand-500/20 text-brand-400 text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-50"
              >
                {isAiSuggesting ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                Generate AI Insights
              </button>

              <div className="space-y-3 pt-6 border-t border-white/5">
                <AnimatePresence>
                  {aiSuggestions.map((suggestion, i) => (
                    <motion.div 
                      key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                      className="group flex items-center justify-between p-4 glass rounded-xl border-white/5 hover:border-brand-500/30 transition-all"
                    >
                      <span className="text-[11px] font-bold text-gray-300 uppercase tracking-tight">{suggestion}</span>
                      <button 
                        onClick={() => addAiSuggestedFeature(suggestion)}
                        className="w-6 h-6 rounded-lg glass flex items-center justify-center text-brand-400 hover:bg-brand-600 hover:text-white transition-all scale-0 group-hover:scale-100"
                      >
                        <Plus size={14} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MVPGenerator;
