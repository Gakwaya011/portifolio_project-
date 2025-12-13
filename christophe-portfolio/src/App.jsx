import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, Linkedin, Mail, FileText, ExternalLink, 
  Cpu, Code2, Database, Globe, Award, Eye, X, Terminal, ArrowRight
} from 'lucide-react';

import profilePic from './assets/profile.jpeg'; 

// --- 1. DATA CONSTANTS ---

const SKILLS = [
  "Python", "TensorFlow", "Reinforcement Learning", "NLP", 
  "React", "TypeScript", "Node.js", "Express", "Django", "Flask", "FastAPI",
  "MongoDB", "MySQL", "PostgreSQL", "Docker", "AWS", "Git"
];

const CERTIFICATES = [
  { 
    name: "Fundamentals of Deep Learning", 
    issuer: "NVIDIA", 
    date: "Dec 2025", 
    desc: "Competency in training deep neural networks, optimizations, and deployment strategies.",
    id: "cert0" 
  },
  { 
    name: "Synapse AI Bootcamp", 
    issuer: "Caltech", 
    date: "Nov 2025", 
    desc: "Intensive training on AI scalability and foundations.",
    id: "cert1" 
  },
  { 
    name: "Software Engineering", 
    issuer: "ALX Africa", 
    date: "2024-2025", 
    desc: "12-month rigorous program with backend specialization.",
    id: "cert2" 
  },
  { 
    name: "Supervised Learning", 
    issuer: "DeepLearning.AI", 
    date: "2025", 
    desc: "Mastering regression, classification, and neural networks.",
    id: "cert3" 
  },
  { 
    name: "Unsupervised Learning", 
    issuer: "Univ. of Michigan", 
    date: "2025", 
    desc: "Clustering, anomaly detection, and dimensionality reduction.",
    id: "cert4" 
  },
  { 
    name: "Agile Essentials", 
    issuer: "Google", 
    date: "2025", 
    desc: "Project management methodologies for software teams.",
    id: "cert5" 
  }
];

const PROJECTS = [
  {
    title: "Finance Chatbot (DistilGPT-2)",
    desc: "A domain-specific financial advisor built with a fine-tuned DistilGPT-2 transformer. Features a custom TensorFlow training loop and real-time W&B experiment tracking. Achieved 53.5% loss reduction.",
    tags: ["NLP", "TensorFlow", "Hugging Face", "WandB"],
    links: [
      { label: "GitHub", url: "https://github.com/Gakwaya011/AskFinanceAI" },
      { label: "Model", url: "https://huggingface.co/brillant024/finance-chatbot-model" }
    ],
    color: "indigo",
    featured: true
  },
  {
    title: "AI Nutrition Optimizer",
    desc: "Intelligent agent trained using PPO, A2C, and DQN algorithms to optimize athlete nutrition. Achieved a 427-point performance improvement over baseline models.",
    tags: ["Python", "RL", "TensorFlow", "NumPy"],
    links: [
      { label: "GitHub", url: "https://github.com/Gakwaya011/Christophe_Gakwaya_rl_summative" }
    ],
    color: "teal",
    featured: true
  },
  {
    title: "TRUK Logistics",
    desc: "Real-time logistics tracking system with interactive dashboards. Built for a Rwandan client to handle fleet management, live delivery tracking, and analytics.",
    tags: ["Node.js", "React", "Google Maps"],
    links: [
      { label: "Live App", url: "https://truk-rwanda-qziw.vercel.app/" },
      { label: "GitHub", url: "https://github.com/Gakwaya011/TRUK-Rwanda" }
    ],
    color: "orange"
  },
  {
    title: "Hinga Heza Land",
    desc: "Agricultural land listing platform connecting buyers and sellers. Features Google Sign-In, JWT auth, and detailed soil/crop history listings to empower local farmers.",
    tags: ["React", "Node.js", "MySQL", "Sequelize"],
    links: [
      { label: "Live App", url: "https://hinga-heza-app.onrender.com" },
      { label: "GitHub", url: "https://github.com/Gakwaya011/hinga-heza-app" }
    ],
    color: "green"
  },
  {
    title: "Vehicle Classifier MLOps",
    desc: "End-to-end MLOps pipeline. Features auto-retraining via API, Streamlit UI, and deployment on Render with load testing (Locust).",
    tags: ["MLOps", "Flask", "Docker", "Streamlit"],
    links: [
      { label: "Live UI", url: "https://vehicle-classifier-ui.onrender.com/" },
      { label: "GitHub", url: "https://github.com/Gakwaya011/Summative-assignment---MLOP" }
    ],
    color: "pink"
  },
  {
    title: "Bloom AgriTech",
    desc: "Empowering Rwandan farmers with a marketplace and expert advice platform. I engineered the Django backend to handle localized data and market price tracking.",
    tags: ["Django", "Python", "SQLite", "React"],
    links: [
      { label: "GitHub", url: "https://github.com/buwituze/Bloom-web-application" }
    ],
    color: "blue"
  },
  {
    title: "Soil pH Prediction",
    desc: "Mobile-first ML solution. Random Forest model served via FastAPI to a Flutter app, allowing farmers to predict soil health instantly.",
    tags: ["FastAPI", "Flutter", "Scikit-learn"],
    links: [
      { label: "GitHub", url: "https://github.com/Gakwaya011/Soil_PH_prediction.git" },
      { label: "Demo", url: "https://youtu.be/eCww5HfpBak" }
    ],
    color: "teal"
  },
  {
    title: "Event_EASE",
    desc: "Comprehensive event planning platform with budget tracking and real-time collaboration. Built with Flutter frontend and Firebase backend.",
    tags: ["Flutter", "Firebase", "Mobile"],
    links: [
      { label: "GitHub", url: "https://github.com/Gakwaya011/Event_EASE.git" }
    ],
    color: "purple"
  }
];

// --- 2. ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 100 }
  }
};

// --- 3. COMPONENTS ---

const Loader = ({ setLoading }) => (
  <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-slate-950 to-slate-900" exit={{ opacity: 0 }}>
    <div className="relative flex flex-col items-center justify-center gap-6">
      <motion.div 
        className="relative h-32 w-32"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-teal-400 border-r-teal-400" />
      </motion.div>
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-center"
      >
        <div className="text-3xl font-bold text-white font-mono tracking-tight">CG<span className="text-teal-400">.</span></div>
        <p className="text-xs text-slate-400 mt-2 tracking-widest">CRAFTING EXCELLENCE</p>
      </motion.div>
    </div>
  </motion.div>
);

const SpotlightCard = ({ children, className = "" }) => {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] shadow-2xl transition-all duration-300 hover:border-white/20 hover:shadow-2xl hover:shadow-teal-500/10 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(45, 212, 191, 0.15), transparent 40%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

const CertificateModal = ({ cert, onClose }) => (
  <motion.div 
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
    onClick={onClose}
  >
    <motion.div 
      initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
      className="bg-gradient-to-br from-slate-900 to-slate-950 border border-white/10 rounded-2xl max-w-lg w-full p-8 relative shadow-2xl"
      onClick={e => e.stopPropagation()}
    >
      <button onClick={onClose} className="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors p-1 hover:bg-white/5 rounded-lg">
        <X size={24} />
      </button>
      
      <div className="mb-6 flex justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: "spring" }}
          className="h-24 w-24 rounded-xl bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center text-teal-400 border border-teal-500/20"
        >
          <Award size={48} />
        </motion.div>
      </div>
      
      <h3 className="text-2xl font-bold text-white text-center mb-2">{cert.name}</h3>
      <p className="text-teal-400 text-center font-medium mb-6">{cert.issuer} • {cert.date}</p>
      
      <div className="bg-white/5 rounded-xl p-4 mb-6 border border-white/10">
        <p className="text-slate-300 text-center text-sm leading-relaxed">{cert.desc}</p>
      </div>

      <div className="flex justify-center">
        <button onClick={onClose} className="flex items-center gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white px-6 py-3 rounded-lg font-bold transition-all shadow-lg shadow-teal-500/20">
          Close
        </button>
      </div>
    </motion.div>
  </motion.div>
);

// --- 4. MAIN APP ---
export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => { 
    setTimeout(() => setLoading(false), 2500); 
  }, []);

  return (
    <div className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 min-h-screen text-slate-300 font-sans selection:bg-teal-500/40">
      <AnimatePresence>
        {loading && <Loader setLoading={setLoading} />}
        {selectedCert && <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          
          {/* Animated Background */}
          <div className="fixed inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:40px_40px]" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl opacity-20" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl opacity-20" />
          </div>

          {/* Navbar */}
          <nav className="fixed top-0 w-full z-40 border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-2xl font-bold text-white tracking-tight"
              >
                Christophe<span className="text-teal-400">.</span>
              </motion.div>
              <div className="hidden md:flex gap-8 text-sm font-medium">
                {["About", "Projects", "Certificates"].map((item, i) => (
                  <motion.a 
                    key={i}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    href={`#${item.toLowerCase()}`} 
                    className="relative text-slate-300 hover:text-white transition-colors group"
                  >
                    {item}
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-teal-400 to-cyan-400 group-hover:w-full transition-all duration-300" />
                  </motion.a>
                ))}
              </div>
              <motion.a 
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                href="/resume.pdf" 
                download="Christophe_Gakwaya_Resume.pdf"
                className="flex items-center gap-2 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 hover:from-teal-500/30 hover:to-cyan-500/30 text-teal-300 border border-teal-500/30 px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-lg shadow-teal-500/5 group"
                title="Download CV - PDF Format"
              >
                <FileText size={14} /> Download CV
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ArrowRight size={14} />
                </motion.div>
              </motion.a>
            </div>
          </nav>

          <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
            
            {/* HERO SECTION */}
            <section id="about" className="grid md:grid-cols-2 gap-16 items-center mb-40">
              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-teal-500/10 to-cyan-500/10 text-teal-300 text-xs font-bold border border-teal-500/20 mb-8"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                  </span>
                  OPEN FOR OPPORTUNITIES
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-6xl md:text-7xl font-bold text-white leading-tight mb-6 tracking-tight"
                >
                  Building Solutions<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-indigo-500">
                    for the Real World.
                  </span>
                </motion.h1>

                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg text-slate-400 leading-relaxed mb-8 max-w-lg"
                >
                  I'm <span className="text-white font-semibold">Christophe Gakwaya</span>, a passionate Software Engineer based in Rwanda. I specialize in creating impactful solutions using <span className="text-teal-300 font-medium">Web Technologies</span> and <span className="text-indigo-300 font-medium">Machine Learning</span> to solve real-world problems.
                </motion.p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap gap-4"
                >
                  <a 
                    href="mailto:christophegakwaya@gmail.com?subject=Project%20Inquiry&body=Hi%20Christophe,%20I%20saw%20your%20portfolio..." 
                    className="flex items-center gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white px-7 py-3 rounded-lg font-bold transition-all shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 group"
                  >
                    <Mail size={18} /> Get In Touch
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a href="https://github.com/Gakwaya011" target="_blank" rel="noreferrer" className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/50 rounded-lg transition-all hover:shadow-lg hover:shadow-teal-500/20">
                    <Github size={20} className="text-slate-300 hover:text-teal-400" />
                  </a>
                  <a href="https://www.linkedin.com/in/christophe-gakwaya-9204ba294/" target="_blank" rel="noreferrer" className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/50 rounded-lg transition-all hover:shadow-lg hover:shadow-teal-500/20">
                    <Linkedin size={20} className="text-slate-300 hover:text-teal-400" />
                  </a>
                </motion.div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ delay: 0.4, duration: 0.8 }} 
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/30 to-purple-500/30 rounded-3xl blur-3xl group-hover:blur-4xl transition-all duration-700 opacity-0 group-hover:opacity-100" />
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] aspect-square md:aspect-auto md:h-[500px]">
                  <img src={profilePic} alt="Christophe Gakwaya" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
              </motion.div>
            </section>

            {/* SKILLS SECTION */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="mb-40 py-20 border-y border-white/5"
            >
              <div className="flex items-center gap-3 mb-8">
                <Terminal size={24} className="text-teal-400" />
                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Technical Arsenal</h2>
              </div>
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
              >
                {SKILLS.map((skill, i) => (
                  <motion.span 
                    key={i} 
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="px-4 py-2 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-lg text-sm font-medium hover:border-teal-500/50 hover:text-teal-400 hover:shadow-lg hover:shadow-teal-500/20 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            {/* PROJECTS SECTION */}
            <section id="projects" className="mb-40">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center justify-between mb-16"
              >
                <div>
                  <h2 className="text-4xl font-bold text-white mb-2">Featured Projects</h2>
                  <p className="text-slate-400 text-sm">Innovative solutions powered by modern technology</p>
                </div>
                <a href="https://github.com/Gakwaya011" target="_blank" rel="noreferrer" className="hidden md:flex items-center gap-2 text-sm text-teal-400 hover:text-teal-300 group">
                  View All <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
              
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {PROJECTS.map((project, index) => (
                  <motion.div key={index} variants={itemVariants} className={project.featured ? "md:col-span-2" : ""}>
                    <SpotlightCard className="h-full group">
                      <div className="p-8 h-full flex flex-col">
                        <div className="flex items-start justify-between mb-4">
                          <motion.div 
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className={`p-3 rounded-lg bg-${project.color}-500/10 text-${project.color}-400`}
                          >
                            {index === 0 ? <Cpu size={24} /> : index === 1 ? <Database size={24} /> : <Code2 size={24} />}
                          </motion.div>
                          <div className="flex gap-2">
                            {project.links.map((link, idx) => (
                              <a 
                                key={idx} 
                                href={link.url} 
                                target="_blank" 
                                rel="noreferrer"
                                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-teal-400 transition-all hover:shadow-lg hover:shadow-teal-500/20"
                                title={link.label}
                              >
                                {link.label.includes("Git") ? <Github size={16} /> : <ExternalLink size={16} />}
                              </a>
                            ))}
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">{project.title}</h3>
                        <p className="text-slate-400 leading-relaxed mb-6 flex-grow text-sm">
                          {project.desc}
                        </p>
                        
                        <div className="flex flex-wrap gap-2 mt-auto">
                          {project.tags.map(tag => (
                            <span key={tag} className="text-xs font-mono text-slate-300 bg-white/5 px-2 py-1 rounded border border-white/5">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </motion.div>
            </section>

            {/* CERTIFICATES SECTION */}
            <section id="certificates" className="mb-20">
              <h2 className="text-4xl font-bold text-white mb-3">Certifications</h2>
              <p className="text-slate-400 text-sm mb-10">Professional credentials and continuous learning</p>
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {CERTIFICATES.map((cert, index) => (
                  <motion.div 
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedCert(cert)}
                    className="flex items-center gap-4 p-5 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 hover:border-teal-500/30 transition-all cursor-pointer group shadow-lg hover:shadow-teal-500/10"
                  >
                    <div className="p-3 rounded-lg bg-teal-500/10 text-teal-400 group-hover:bg-teal-500/20 transition-colors">
                      <Award size={20} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-200 group-hover:text-teal-300 transition-colors">{cert.name}</h4>
                      <p className="text-xs text-slate-500">{cert.issuer} • {cert.date}</p>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Eye size={16} className="text-teal-500" />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </section>

            {/* FOOTER */}
            <footer className="pt-20 border-t border-white/5 text-center text-slate-600 text-sm">
              <p>Designed & Built by Christophe Gakwaya.</p>
              <p className="mt-2">Kigali, Rwanda • christophegakwaya@gmail.com</p>
            </footer>

          </main>
        </motion.div>
      )}
    </div>
  );
}