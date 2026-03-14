import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Zap, Shield, Rocket, MessageSquare, Repeat, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-brand-500/30">
      {/* Hero Section */}
      <nav className="fixed top-0 w-full z-50 glass-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Zap className="text-white fill-white" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">SprintMVP</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#solution" className="hover:text-white transition-colors">Solution</a>
            <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
          </div>
          <Link to="/dashboard" className="btn-primary py-2 px-5 text-sm">
            Launch App
          </Link>
        </div>
      </nav>

      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-500/10 blur-[120px] rounded-full -z-10" />
        
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-8 inline-block">
              Hackathon Project • TN-IMPACT
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
              Build MVP Faster. <br />
              <span className="gradient-text">Avoid Feature Over-Scoping.</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              SprintMVP helps development teams prioritize essential features, reduce complexity, and launch products faster using an Agile MVP framework.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/dashboard" className="btn-primary text-lg w-full sm:w-auto">
                Start Planning MVP <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 px-6 border-t border-white/5" id="features">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Complexity Trap</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Software teams often try to build too many features in version 1 of a product. This causes development delays and higher costs.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { title: "Feature Over-Scoping", desc: "Adding non-essential features that delay core value delivery.", icon: Zap },
              { title: "Development Delays", desc: "Long cycles that postpone user feedback and market testing.", icon: Rocket },
              { title: "System Complexity", desc: "Bloated codebases that are harder to maintain and scale.", icon: Shield },
              { title: "Late Market Release", desc: "Missing the window of opportunity due to extended build times.", icon: BarChart3 }
            ].map((item, i) => (
              <motion.div key={i} variants={itemVariants} className="card-premium">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/5">
                  <item.icon className="text-brand-400" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24 px-6 bg-white/[0.02]" id="solution">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Agile MVP Development Framework</h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Instead of building everything at once, teams should focus on essential features first, release early, gather feedback, and improve through iterations.
              </p>
              
              <div className="space-y-6">
                {[
                  { step: "1", title: "Identify Problem", text: "Pinpoint the core pain point your product solves." },
                  { step: "2", title: "Prioritize Features", text: "Map features to Must, Should, and Could Have." },
                  { step: "3", title: "Develop MVP", text: "Build only the 'Must Have' features for version 1." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-sm">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{item.title}</h4>
                      <p className="text-gray-400 text-sm">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-brand-500/20 blur-[80px] rounded-full" />
              <div className="relative glass p-8 rounded-3xl border border-white/10 shadow-2xl">
                <div className="flex flex-col gap-4">
                  {[
                    "Release to Users",
                    "Collect Feedback",
                    "Improve Iteratively"
                  ].map((text, i) => (
                    <motion.div 
                      key={i}
                      initial={{ x: 20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 + (i * 0.1) }}
                      className="p-4 glass rounded-xl flex items-center gap-4"
                    >
                      <CheckCircle className="text-green-400" size={20} />
                      <span className="font-medium">{text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-6" id="benefits">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Driving Success</h2>
            <p className="text-gray-400">Why the world's best teams use the SprintMVP methodology.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "Faster Product Development", desc: "Reduce time-to-market by 50% by focusing on what matters.", icon: Zap },
              { title: "Reduced Complexity", desc: "Maintain a lean codebase that evolves with user needs.", icon: Shield },
              { title: "Early User Feedback", desc: "Validate your ideas with real users before over-investing.", icon: MessageSquare },
              { title: "Better Product-Market Fit", desc: "Pivot easily based on data-driven feedback loops.", icon: Repeat }
            ].map((item, i) => (
              <div key={i} className="flex gap-6 p-8 glass rounded-2xl">
                <div className="flex-shrink-0 w-14 h-14 bg-brand-500/10 rounded-xl flex items-center justify-center">
                  <item.icon className="text-brand-400" size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Zap className="text-brand-500 fill-brand-500" size={20} />
            <span className="font-bold">SprintMVP</span>
          </div>
          <div className="text-gray-500 text-sm">
            © 2026 TN-IMPACT Hackathon Project • Team Sprint
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
