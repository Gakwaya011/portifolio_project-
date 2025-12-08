import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, ArrowUpRight, Cpu, Network, Database } from 'lucide-react';

// --- SPOTLIGHT CARD COMPONENT ---
// This creates the glowing effect that follows your mouse
const SpotlightCard = ({ children, className = "" }) => {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-white/5 px-8 py-10 shadow-2xl ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(45, 212, 191, 0.1), transparent 40%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

// --- MAIN COMPONENT ---
export default function App() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <div className="relative min-h-screen selection:bg-teal-500/30">
      
      {/* Background Grid Effect */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-grid opacity-20" />
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 backdrop-blur-sm">
        <div className="text-xl font-bold tracking-tighter text-white">CG<span className="text-teal-400">.</span></div>
        <div className="flex gap-6 text-sm font-medium text-slate-400">
          <a href="#work" className="hover:text-white transition-colors">Work</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="mailto:christophegakwaya@gmail.com" className="text-teal-400 hover:text-teal-300 transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative z-10 flex min-h-screen flex-col justify-center px-6 md:px-24 pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="mb-6 inline-flex items-center rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-300">
            <span className="mr-2 h-2 w-2 rounded-full bg-teal-400 animate-pulse"></span>
            Available for hire
          </div>
          <h1 className="text-5xl md:text-8xl font-bold leading-tight tracking-tight text-white mb-8">
            I engineer <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-indigo-500">
              machine intelligence.
            </span>
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed mb-10">
            Hi, I'm <span className="text-white font-medium">Christophe Gakwaya</span>. 
            I build production-ready software powered by Reinforcement Learning and NLP.
            Currently bridging the gap between research and reality.
          </p>
          
          <div className="flex gap-4">
            <a href="https://github.com/Gakwaya011" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-lg bg-white text-black px-6 py-3 font-semibold hover:bg-slate-200 transition-colors">
              <Github size={20} /> GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 font-semibold hover:bg-white/10 transition-colors">
              <Linkedin size={20} /> LinkedIn
            </a>
          </div>
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div 
          style={{ y }}
          className="absolute bottom-10 right-10 hidden md:block"
        >
          <ArrowUpRight size={48} className="text-teal-500/20 rotate-180" />
        </motion.div>
      </header>

      {/* Skills Section (Ticker style) */}
      <section className="border-y border-white/5 bg-white/[0.02] py-12 backdrop-blur">
        <div className="px-6 md:px-24">
          <p className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-500">Technologies</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-3 text-slate-300">
              <Cpu className="text-teal-400" /> 
              <span>Reinforcement Learning</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Network className="text-indigo-400" /> 
              <span>TensorFlow / PyTorch</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Database className="text-pink-400" /> 
              <span>PostgreSQL & SQL</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <span className="text-lg font-bold text-yellow-400">{`{ }`}</span> 
              <span>Python & JavaScript</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="work" className="relative z-10 px-6 md:px-24 py-32">
        <h2 className="mb-16 text-3xl md:text-5xl font-bold text-white">Selected Projects</h2>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          
          {/* Project 1 */}
          <SpotlightCard className="lg:col-span-2">
            <div className="flex flex-col md:flex-row gap-8 justify-between h-full">
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="mb-4 flex items-center gap-2">
                    <span className="h-px flex-1 bg-teal-500/50"></span>
                    <span className="text-xs font-mono text-teal-400">FEATURED</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">AI Nutrition Optimizer</h3>
                  <p className="text-slate-400 leading-relaxed mb-6">
                    A complex Reinforcement Learning agent (PPO, A2C, DQN) that generates optimal nutrition plans for athletes. 
                    I achieved a <span className="text-white">427-point performance increase</span> over baseline models.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'RL', 'TensorFlow', 'NumPy'].map(tag => (
                    <span key={tag} className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-300 border border-white/5">{tag}</span>
                  ))}
                </div>
              </div>
              
              {/* This is where your screenshot goes. Using a gradient placeholder for now. */}
              <div className="w-full md:w-64 h-48 rounded-lg bg-gradient-to-br from-teal-900/50 to-black border border-teal-500/20 flex items-center justify-center">
                 <span className="text-teal-500/40 text-sm font-mono">Agent Visualization</span>
              </div>
            </div>
          </SpotlightCard>

          {/* Project 2 */}
          <SpotlightCard>
            <div className="h-full flex flex-col justify-between">
              <div>
                 <h3 className="text-2xl font-bold text-white mb-2">TRUK Logistics</h3>
                 <p className="text-slate-400 text-sm mb-4">
                   Real-time fleet tracking system with interactive dashboards. Built for a Rwandan logistics client to solve delivery delays.
                 </p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/5">
                <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                        <span className="w-3 h-3 rounded-full bg-red-500"></span>
                        <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                        <span className="w-3 h-3 rounded-full bg-green-500"></span>
                    </div>
                    <span className="text-xs text-slate-500">Node.js + React</span>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Project 3 */}
          <SpotlightCard>
            <div className="h-full flex flex-col justify-between">
              <div>
                 <h3 className="text-2xl font-bold text-white mb-2">AskFinanceAI</h3>
                 <p className="text-slate-400 text-sm mb-4">
                   NLP Chatbot fine-tuned on 2,000+ financial Q&A pairs. Reduces training loss by 53.5% using DistilGPT-2.
                 </p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/5">
                 <div className="flex gap-2 text-xs text-indigo-300">
                    <span>#Transformers</span>
                    <span>#HuggingFace</span>
                 </div>
              </div>
            </div>
          </SpotlightCard>
          
           {/* Project 4 */}
           <SpotlightCard>
            <div className="h-full flex flex-col justify-between">
              <div>
                 <h3 className="text-2xl font-bold text-white mb-2">Hinga Heza</h3>
                 <p className="text-slate-400 text-sm mb-4">
                   Full-stack agricultural marketplace connecting farmers to buyers with JWT auth and scalable architecture.
                 </p>
              </div>
              <div className="mt-4 pt-4 border-t border-white/5">
                 <div className="flex gap-2 text-xs text-orange-300">
                    <span>#FullStack</span>
                    <span>#Marketplace</span>
                 </div>
              </div>
            </div>
          </SpotlightCard>

        </div>
      </section>

      <footer className="py-12 text-center text-slate-600">
        <p className="text-sm">© 2025 Christophe Gakwaya. Crafted with React & Tailwind.</p>
      </footer>

    </div>
  );
}