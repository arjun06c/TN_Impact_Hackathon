import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  ListTodo, 
  Sparkles, 
  Calendar, 
  MessageSquare, 
  BarChart2, 
  Menu, 
  X,
  Plus,
  Zap,
  ChevronRight,
  TrendingUp,
  Clock,
  CheckCircle2
} from 'lucide-react';

// Sub-components
import Overview from '../components/Dashboard/Overview';
import FeatureManager from '../components/Dashboard/FeatureManager';
import MVPGenerator from '../components/Dashboard/MVPGenerator';
import SprintPlanner from '../components/Dashboard/SprintPlanner';
import FeedbackSystem from '../components/Dashboard/FeedbackSystem';
import Analytics from '../components/Dashboard/Analytics';

const DashboardPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Feature Manager', icon: ListTodo, path: '/dashboard/features' },
    { name: 'MVP Generator', icon: Sparkles, path: '/dashboard/mvp' },
    { name: 'Sprint Planner', icon: Calendar, path: '/dashboard/sprints' },
    { name: 'Feedback', icon: MessageSquare, path: '/dashboard/feedback' },
    { name: 'Analytics', icon: BarChart2, path: '/dashboard/analytics' },
  ];

  const currentPath = location.pathname;

  return (
    <div className="flex h-screen bg-[#030712] text-white">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 glass-dark border-r border-white/5 transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
        <div className="flex items-center gap-3 px-6 h-20 border-b border-white/5">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-lg shadow-brand-500/20">
            <Zap className="text-white fill-white" size={18} />
          </div>
          <span className="text-lg font-bold tracking-tight">SprintMVP</span>
        </div>

        <nav className="p-4 space-y-2 mt-4">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                currentPath === item.path 
                ? 'bg-brand-600/10 text-brand-400 border border-brand-500/20 shadow-sm' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <item.icon size={20} className={currentPath === item.path ? 'text-brand-400' : 'group-hover:text-white'} />
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="p-4 glass rounded-xl border border-white/10">
            <p className="text-sm font-bold">MVP Core Features</p>
            <div className="mt-3 w-full bg-white/5 rounded-full h-1.5">
              <div className="bg-brand-500 h-1.5 rounded-full w-2/3"></div>
            </div>
            <p className="text-[10px] text-brand-400 mt-2">66% Completed</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="h-20 glass-dark border-b border-white/5 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 hover:bg-white/5 rounded-lg"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <h2 className="text-xl font-bold capitalize">
              {menuItems.find(item => item.path === currentPath)?.name || 'Dashboard'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-brand-600/10 text-brand-400 border border-brand-500/20 rounded-lg text-sm font-medium hover:bg-brand-600/20 transition-all">
              <Plus size={16} /> New Feature
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-blue-600 p-0.5 shadow-lg">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-sm font-bold">
                JD
              </div>
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Routes>
                <Route path="/" element={<Overview />} />
                <Route path="/features" element={<FeatureManager />} />
                <Route path="/mvp" element={<MVPGenerator />} />
                <Route path="/sprints" element={<SprintPlanner />} />
                <Route path="/feedback" element={<FeedbackSystem />} />
                <Route path="/analytics" element={<Analytics />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
