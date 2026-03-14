import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Plus, GripVertical, Trash2, Edit3, MessageSquare, Clock, Zap, Target, BookOpen, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const FeatureManager = () => {
  const [features, setFeatures] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  
  const [formData, setFormData] = useState({ 
    name: '', 
    description: '', 
    priority: 'Must Have',
    estimatedTime: '2 days',
    dependencies: 'None'
  });

  const columns = {
    'Must Have': features.filter(f => f.priority === 'Must Have'),
    'Should Have': features.filter(f => f.priority === 'Should Have'),
    'Could Have': features.filter(f => f.priority === 'Could Have'),
    'Won\'t Have': features.filter(f => f.priority === 'Won\'t Have'),
  };

  useEffect(() => {
    fetchFeatures();
  }, []);

  const fetchFeatures = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/features');
      setFeatures(res.data);
    } catch (err) {
      console.error("Failed to fetch features", err);
    }
  };

  const handleDragEnd = async (result) => {
    if (!result.destination) return;
    const { source, destination, draggableId } = result;
    if (source.droppableId === destination.droppableId) return;

    const newPriority = destination.droppableId;
    const updatedFeatures = features.map(f => 
      f._id === draggableId ? { ...f, priority: newPriority } : f
    );
    setFeatures(updatedFeatures);

    try {
      await axios.put(`http://localhost:5000/api/features/${draggableId}`, { priority: newPriority });
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        const res = await axios.put(`http://localhost:5000/api/features/${selectedFeature._id}`, formData);
        setFeatures(features.map(f => f._id === selectedFeature._id ? res.data : f));
        setSelectedFeature(res.data);
        setIsEditing(false);
      } else {
        const res = await axios.post('http://localhost:5000/api/features', formData);
        setFeatures([...features, res.data]);
        setIsAdding(false);
      }
      setFormData({ name: '', description: '', priority: 'Must Have', estimatedTime: '2 days', dependencies: 'None' });
    } catch (err) {
      console.error("Operation failed", err);
    }
  };

  const deleteFeature = async (id) => {
    if (!window.confirm("Are you sure you want to delete this feature?")) return;
    setFeatures(features.filter(f => f._id !== id));
    setSelectedFeature(null);
    try {
      await axios.delete(`http://localhost:5000/api/features/${id}`);
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  const openDetails = (feature) => {
    setSelectedFeature(feature);
    setIsEditing(false);
  };

  const startEdit = (feature) => {
    setFormData({
      name: feature.name,
      description: feature.description,
      priority: feature.priority,
      estimatedTime: feature.estimatedTime || '2 days',
      dependencies: feature.dependencies || 'None'
    });
    setIsEditing(true);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold italic">Feature Backlog</h2>
          <p className="text-gray-400 text-sm">Strategic multi-column prioritization for MVP success.</p>
        </div>
        <button 
          onClick={() => { setIsAdding(true); setIsEditing(false); }}
          className="btn-primary"
        >
          <Plus size={20} /> Add Feature
        </button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto min-h-0 pb-4 custom-scrollbar">
          {Object.entries(columns).map(([priority, columnFeatures]) => (
            <div key={priority} className="flex flex-col h-full min-w-[280px]">
              <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${
                    priority === 'Must Have' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 
                    priority === 'Should Have' ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.5)]' : 
                    priority === 'Could Have' ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'bg-gray-500'
                  }`} />
                  <h3 className="font-bold text-xs uppercase tracking-[0.2em] text-gray-400">{priority}</h3>
                </div>
                <span className="text-[10px] font-bold bg-white/5 px-2 py-0.5 rounded border border-white/5">{columnFeatures.length}</span>
              </div>

              <Droppable droppableId={priority}>
                {(provided, snapshot) => (
                  <div
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className={`flex-1 glass rounded-3xl p-3 border border-white/5 space-y-3 transition-all duration-300 ${
                      snapshot.isDraggingOver ? 'bg-white/[0.08] ring-1 ring-brand-500/20' : ''
                    }`}
                  >
                    {columnFeatures.map((feature, index) => (
                      <Draggable key={feature._id} draggableId={feature._id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            onClick={() => openDetails(feature)}
                            className={`p-5 glass rounded-2xl border border-white/10 group cursor-pointer hover:border-brand-500/50 transition-all active:scale-95 ${
                              snapshot.isDragging ? 'shadow-2xl scale-105 z-50 bg-brand-900/40 border-brand-500 rotate-2' : ''
                            }`}
                          >
                            <div className="flex justify-between items-start mb-3">
                              <h4 className="font-bold text-sm group-hover:text-brand-400 transition-colors uppercase tracking-tight">{feature.name}</h4>
                              <div {...provided.dragHandleProps} className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 p-1">
                                <GripVertical size={14} />
                              </div>
                            </div>
                            <p className="text-[11px] text-gray-400 line-clamp-2 mb-4 leading-relaxed">{feature.description}</p>
                            <div className="flex justify-between items-center pt-3 border-t border-white/5 mt-auto">
                              <div className="flex items-center gap-2 text-[10px] text-gray-500 font-medium">
                                <Clock size={12} className="text-brand-500" /> {feature.estimatedTime || '2 days'}
                              </div>
                              <div className="flex items-center gap-1 text-[10px] text-gray-500 shadow-sm">
                                <MessageSquare size={10} /> 0
                              </div>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>

      {/* Feature Details Modal */}
      <AnimatePresence>
        {selectedFeature && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedFeature(null)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 40 }}
              className="relative w-full max-w-2xl glass-dark rounded-[2.5rem] border border-white/10 p-10 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6">
                <button onClick={() => setSelectedFeature(null)} className="text-gray-500 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-brand-600/20 rounded-2xl flex items-center justify-center border border-brand-500/20">
                  <Zap className="text-brand-400" size={28} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold uppercase tracking-tight">{selectedFeature.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs font-bold text-brand-400 tracking-widest uppercase">ID: {selectedFeature._id.slice(-6)}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-600" />
                    <span className="text-xs text-gray-500 font-medium uppercase">{selectedFeature.priority}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
                <div className="space-y-6 md:col-span-2">
                  <div>
                    <h4 className="text-[10px] uppercase font-black text-gray-500 tracking-[0.2em] mb-3">Feature Definition</h4>
                    <p className="text-gray-300 leading-relaxed text-sm bg-white/5 p-4 rounded-xl border border-white/5 italic">
                      {selectedFeature.description || 'No description provided.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <div className="flex items-center gap-2 mb-2 text-brand-400">
                        <Clock size={14} />
                        <span className="text-[10px] font-bold uppercase">Estimated Time</span>
                      </div>
                      <p className="font-bold text-lg">{selectedFeature.estimatedTime || 'N/A'}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                      <div className="flex items-center gap-2 mb-2 text-purple-400">
                        <Target size={14} />
                        <span className="text-[10px] font-bold uppercase">Dependencies</span>
                      </div>
                      <p className="font-bold text-lg truncate">{selectedFeature.dependencies || 'None'}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] uppercase font-black text-gray-500 tracking-[0.2em] mb-3">Governance</h4>
                  <button onClick={() => startEdit(selectedFeature)} className="w-full btn-secondary py-3 flex items-center justify-center gap-2">
                    <Edit3 size={16} /> Edit Details
                  </button>
                  <button onClick={() => deleteFeature(selectedFeature._id)} className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 py-3 rounded-xl transition-all flex items-center justify-center gap-2">
                    <Trash2 size={16} /> Archive Feature
                  </button>
                  <div className="mt-8 p-4 glass rounded-xl border border-brand-500/10 bg-brand-500/[0.02]">
                    <h5 className="text-[9px] font-black uppercase text-brand-400 mb-2">MVP Strategy</h5>
                    <p className="text-[10px] text-gray-400 leading-tight">
                      {selectedFeature.priority === 'Must Have' ? 'Critical for launch. High priority in Sprint 1.' : 'Deferred to follow-up iterations.'}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add / Edit Form Modal */}
      <AnimatePresence>
        {(isAdding || isEditing) && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => { setIsAdding(false); setIsEditing(false); }} className="absolute inset-0 bg-black/90 backdrop-blur-xl" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg glass-dark rounded-[2.5rem] border border-white/10 p-10 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-500 to-purple-600" />
              <h3 className="text-3xl font-bold mb-8 uppercase italic">{isEditing ? 'Refine Feature' : 'Scope Feature'}</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase font-black text-gray-500 tracking-[0.2em] mb-2">Feature Label</label>
                  <input 
                    type="text" required value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g. Real-time Notifications"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20 transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-black text-gray-500 tracking-[0.2em] mb-2">Strategic Description</label>
                  <textarea 
                    rows="3" value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Describe value proposition..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20 transition-all resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-black text-gray-500 tracking-[0.2em] mb-2">Priority Bucket</label>
                    <select 
                      value={formData.priority}
                      onChange={(e) => setFormData({...formData, priority: e.target.value})}
                      className="w-full bg-[#030712] border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-brand-500 transition-all"
                    >
                      <option value="Must Have">Must Have</option>
                      <option value="Should Have">Should Have</option>
                      <option value="Could Have">Could Have</option>
                      <option value="Won't Have">Won't Have</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-black text-gray-500 tracking-[0.2em] mb-2">Est. Dev Time</label>
                    <input 
                      type="text" value={formData.estimatedTime}
                      onChange={(e) => setFormData({...formData, estimatedTime: e.target.value})}
                      placeholder="e.g. 3 days"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-black text-gray-500 tracking-[0.2em] mb-2">Internal Blockers</label>
                  <input 
                    type="text" value={formData.dependencies}
                    onChange={(e) => setFormData({...formData, dependencies: e.target.value})}
                    placeholder="e.g. Auth System"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-brand-500 transition-all"
                  />
                </div>
                
                <div className="flex gap-4 pt-4">
                  <button type="button" onClick={() => { setIsAdding(false); setIsEditing(false); }} className="flex-1 btn-secondary text-sm font-bold uppercase tracking-widest">Cancel</button>
                  <button type="submit" className="flex-1 btn-primary text-sm font-bold uppercase tracking-widest bg-brand-600 shadow-xl shadow-brand-500/20">
                    {isEditing ? 'Update Logic' : 'Commit Feature'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FeatureManager;
