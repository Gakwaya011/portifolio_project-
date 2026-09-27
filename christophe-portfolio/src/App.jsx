import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  Github, Linkedin, Mail, FileText, ExternalLink, Download, Eye, X, Menu,
  Copy, Check, MapPin, BadgeCheck, ArrowRight, ArrowUpRight, Maximize2,
  Award, Terminal, GraduationCap, Briefcase
} from 'lucide-react';

import profilePic from './assets/profile.jpeg';
import { PROFILE, SKILL_GROUPS, CLIENTS, BACKGROUND, PROJECTS, CERTIFICATES } from './data';

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
};

const stagger = {
  variants: containerVariants,
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-80px" },
};

// --- COMPONENTS ---

const Loader = () => (
  <motion.div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-slate-950 to-slate-900" exit={{ opacity: 0 }}>
    <div className="relative flex items-center justify-center">
      <motion.div
        className="absolute h-28 w-28 rounded-full border-2 border-transparent border-t-teal-400 border-r-teal-400"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      />
      <div className="text-3xl font-bold text-white font-mono tracking-tight">CG<span className="text-teal-400">.</span></div>
    </div>
  </motion.div>
);

// Card with a soft teal glow that follows the cursor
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
        className="pointer-events-none absolute -inset-px transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(45, 212, 191, 0.15), transparent 40%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

const SectionTitle = ({ title, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="mb-12"
  >
    <h2 className="text-4xl font-bold text-white mb-2">{title}</h2>
    {subtitle && <p className="text-slate-400">{subtitle}</p>}
  </motion.div>
);

const Tag = ({ children }) => (
  <span className="text-xs font-mono text-slate-300 bg-white/5 px-2 py-1 rounded border border-white/5">{children}</span>
);

const IconLink = ({ href, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    title={label}
    aria-label={label}
    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-teal-400 transition-all hover:shadow-lg hover:shadow-teal-500/20"
  >
    {label === "GitHub" ? <Github size={16} /> : <ExternalLink size={16} />}
  </a>
);

const Screenshot = ({ src, alt, onOpen }) => (
  <button
    type="button"
    onClick={onOpen}
    className="group/shot relative block w-full overflow-hidden border-b border-white/10 bg-slate-900 aspect-[2/1]"
    aria-label={`View larger screenshot of ${alt}`}
  >
    <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover/shot:scale-105" />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
    <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-md bg-slate-950/80 px-2.5 py-1.5 text-xs text-slate-200 opacity-0 group-hover/shot:opacity-100 transition-opacity">
      <Maximize2 size={12} /> View
    </span>
  </button>
);

// One modal for everything viewable: the CV, certificates and screenshots.
const Viewer = ({ item, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
        className="flex w-full max-w-5xl max-h-[92vh] flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-4">
          <div className="min-w-0">
            <h3 className="text-lg font-bold text-white truncate">{item.title}</h3>
            {item.subtitle && <p className="text-sm text-teal-400 truncate">{item.subtitle}</p>}
          </div>
          <button onClick={onClose} className="shrink-0 rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white transition-colors" aria-label="Close">
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-slate-950">
          {item.pdf ? (
            <>
              <iframe src={`${item.pdf}#view=FitH`} title={item.title} className="hidden md:block h-[70vh] w-full" />
              <div className="md:hidden p-10 text-center text-sm text-slate-400">
                <FileText size={40} className="mx-auto mb-4 text-teal-400" />
                PDFs are hard to read on a small screen. Open it in a new tab or download it.
              </div>
            </>
          ) : (
            <img src={item.image} alt={item.title} className="mx-auto max-h-[72vh] w-auto" />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 px-6 py-4">
          {item.verify && (
            <a href={item.verify} target="_blank" rel="noreferrer" className="mr-auto inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-teal-400 transition-colors">
              <BadgeCheck size={16} /> Verify
            </a>
          )}
          {item.openUrl && (
            <a href={item.openUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 hover:bg-white/10 transition-colors">
              <ExternalLink size={15} /> {item.openLabel || "Open in new tab"}
            </a>
          )}
          {item.download && (
            <a href={item.download} download={item.downloadName || true} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-teal-500/20 transition-all">
              <Download size={15} /> Download
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const cvItem = {
  title: "My CV",
  subtitle: PROFILE.name,
  pdf: PROFILE.cv,
  openUrl: PROFILE.cv,
  download: PROFILE.cv,
  downloadName: PROFILE.cvDownloadName,
};

const certItem = (cert) => ({
  title: cert.name,
  subtitle: `${cert.issuer} • ${cert.date}`,
  image: cert.preview,
  openUrl: cert.file,
  openLabel: "Open PDF",
  download: cert.file,
  verify: cert.verify,
});

// --- MAIN APP ---
export default function App() {
  const [loading, setLoading] = useState(true);
  const [viewing, setViewing] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const openShot = (title, image, url) =>
    setViewing({ title, image, openUrl: url, openLabel: url ? "Visit site" : undefined });

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 min-h-screen text-slate-300 font-sans selection:bg-teal-500/40">
        <AnimatePresence>
          {loading && <Loader />}
          {viewing && <Viewer item={viewing} onClose={() => setViewing(null)} />}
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
                <motion.a
                  href="#top"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-2xl font-bold text-white tracking-tight"
                >
                  Christophe<span className="text-teal-400">.</span>
                </motion.a>
                <div className="hidden md:flex gap-8 text-sm font-medium">
                  {NAV_ITEMS.map((item, i) => (
                    <motion.a
                      key={item.label}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      href={item.href}
                      className="relative text-slate-300 hover:text-white transition-colors group"
                    >
                      {item.label}
                      <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-teal-400 to-cyan-400 group-hover:w-full transition-all duration-300" />
                    </motion.a>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => setViewing(cvItem)}
                    className="flex items-center gap-2 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 hover:from-teal-500/30 hover:to-cyan-500/30 text-teal-300 border border-teal-500/30 px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-lg shadow-teal-500/5"
                  >
                    <FileText size={14} /> My CV
                  </motion.button>
                  <button onClick={() => setMenuOpen(o => !o)} className="md:hidden p-2 text-slate-300" aria-label="Toggle menu" aria-expanded={menuOpen}>
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                  </button>
                </div>
              </div>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    className="md:hidden overflow-hidden border-t border-white/5 px-4"
                  >
                    {NAV_ITEMS.map(item => (
                      <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="block py-3 text-slate-300 hover:text-teal-400">
                        {item.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </nav>

            <main id="top" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">

              {/* HERO */}
              <section className="grid md:grid-cols-2 gap-16 items-center mb-40">
                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8 }}>
                  <motion.p
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}
                    className="flex items-center gap-3 text-sm text-slate-400 mb-8"
                  >
                    <span className="h-px w-10 bg-teal-400/60" />
                    Software engineer in Kigali
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    className="text-6xl md:text-7xl font-bold text-white leading-tight mb-6 tracking-tight"
                  >
                    Hi, I'm<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-indigo-500">
                      Christophe.
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="text-lg text-slate-400 leading-relaxed mb-8 max-w-lg"
                  >
                    I build websites and apps for businesses in Kigali, and I train <span className="text-teal-300 font-medium">machine learning</span> models for problems I see around me, from farming to fitness to money.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="flex flex-wrap gap-4"
                  >
                    <a
                      href="#contact"
                      className="flex items-center gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white px-7 py-3 rounded-lg font-bold transition-all shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 group"
                    >
                      <Mail size={18} /> Get In Touch
                      <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                    <button
                      onClick={() => setViewing(cvItem)}
                      className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/50 text-white px-6 py-3 rounded-lg font-bold transition-all"
                    >
                      <Eye size={18} /> View CV
                    </button>
                    <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/50 rounded-lg transition-all hover:shadow-lg hover:shadow-teal-500/20">
                      <Github size={20} className="text-slate-300 hover:text-teal-400" />
                    </a>
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/50 rounded-lg transition-all hover:shadow-lg hover:shadow-teal-500/20">
                      <Linkedin size={20} className="text-slate-300 hover:text-teal-400" />
                    </a>
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 0.8 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/30 to-purple-500/30 rounded-3xl blur-3xl transition-all duration-700 opacity-0 group-hover:opacity-100" />
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] aspect-square md:aspect-auto md:h-[500px]">
                    <img src={profilePic} alt={PROFILE.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                  </div>
                </motion.div>
              </section>

              {/* ABOUT */}
              <section id="about" className="mb-40 scroll-mt-24">
                <SectionTitle title="A bit about me" />
                <div className="grid md:grid-cols-[1.5fr_1fr] gap-10 items-start">
                  <motion.div {...stagger} className="space-y-5 text-lg text-slate-400 leading-relaxed">
                    <motion.p variants={itemVariants}>
                      Most of my projects start with something I've noticed around me in Rwanda. Farmers guessing at the quality of their soil. Athletes following meal plans written for someone else's kitchen. Fresh produce spoiling before it reaches the market.
                    </motion.p>
                    <motion.p variants={itemVariants}>
                      I studied Software Engineering at <span className="text-white">African Leadership University</span> with a focus on machine learning. These days I split my time between client work for businesses in Kigali and my own ML projects.
                    </motion.p>
                    <motion.p variants={itemVariants}>
                      I'm looking for a full-time role where I can keep doing both: shipping real products and putting models to work inside them.
                    </motion.p>
                  </motion.div>

                  <motion.div {...stagger} className="space-y-4">
                    {BACKGROUND.map((b, i) => (
                      <motion.div key={b.title} variants={itemVariants}>
                        <SpotlightCard>
                          <div className="p-6 flex gap-4">
                            <div className="p-3 h-fit rounded-lg bg-teal-500/10 text-teal-400">
                              {i === 0 ? <GraduationCap size={20} /> : <Briefcase size={20} />}
                            </div>
                            <div>
                              <h3 className="font-bold text-white">{b.title}</h3>
                              <p className="text-sm text-teal-400">{b.place} • {b.date}</p>
                              <p className="text-sm text-slate-400 mt-2 leading-relaxed">{b.desc}</p>
                            </div>
                          </div>
                        </SpotlightCard>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </section>

              {/* SKILLS */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="mb-40 py-20 border-y border-white/5"
              >
                <div className="flex items-center gap-3 mb-10">
                  <Terminal size={24} className="text-teal-400" />
                  <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">What I work with</h2>
                </div>
                <div className="space-y-8">
                  {SKILL_GROUPS.map(group => (
                    <div key={group.label} className="grid md:grid-cols-[180px_1fr] gap-3 md:gap-8 items-start">
                      <h3 className="text-sm font-semibold text-slate-500 md:pt-2">{group.label}</h3>
                      <motion.div {...stagger} className="flex flex-wrap gap-3">
                        {group.items.map(skill => (
                          <motion.span
                            key={skill}
                            variants={itemVariants}
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="px-4 py-2 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-lg text-sm font-medium hover:border-teal-500/50 hover:text-teal-400 hover:shadow-lg hover:shadow-teal-500/20 transition-all cursor-default"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </motion.div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* CLIENT WORK */}
              <section id="work" className="mb-40 scroll-mt-24">
                <SectionTitle title="Client work" subtitle="Live sites I've built for businesses in Kigali since 2025." />
                <motion.div {...stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {CLIENTS.map(c => (
                    <motion.div key={c.name} variants={itemVariants}>
                      <SpotlightCard className="h-full group">
                        <div className="h-full flex flex-col">
                          <Screenshot src={c.image} alt={c.name} onOpen={() => openShot(c.name, c.image, c.url)} />
                          <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors">{c.name}</h3>
                            <p className="text-slate-400 leading-relaxed mb-6 flex-grow text-sm">{c.desc}</p>
                            <div className="flex flex-wrap gap-2 mb-5">
                              {c.tags.map(t => <Tag key={t}>{t}</Tag>)}
                            </div>
                            <a href={c.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-400 hover:text-teal-300 group/link">
                              {c.urlLabel}
                              <ArrowUpRight size={15} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                            </a>
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </motion.div>
              </section>

              {/* PROJECTS */}
              <section id="projects" className="mb-40 scroll-mt-24">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-end justify-between mb-12"
                >
                  <div>
                    <h2 className="text-4xl font-bold text-white mb-2">Things I've built</h2>
                    <p className="text-slate-400">Mostly machine learning, mostly for problems close to home.</p>
                  </div>
                  <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hidden md:flex items-center gap-2 text-sm text-teal-400 hover:text-teal-300 group">
                    More on GitHub <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </motion.div>

                <motion.div {...stagger} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {PROJECTS.map(p => (
                    <motion.div key={p.title} variants={itemVariants} className={p.featured ? "md:col-span-2 lg:row-span-2" : ""}>
                      <SpotlightCard className="h-full group">
                        <div className="h-full flex flex-col">
                          {p.image && <Screenshot src={p.image} alt={p.title} onOpen={() => openShot(p.title, p.image)} />}
                          <div className="p-8 flex flex-col flex-grow">
                            <div className="flex items-start justify-between gap-4 mb-3">
                              <h3 className="text-xl font-bold text-white group-hover:text-teal-400 transition-colors">{p.title}</h3>
                              <div className="flex gap-2 shrink-0">
                                {p.links.map(l => <IconLink key={l.url} href={l.url} label={l.label} />)}
                              </div>
                            </div>
                            {p.hook && <p className="text-slate-200 mb-3">{p.hook}</p>}
                            <p className="text-slate-400 leading-relaxed mb-6 flex-grow text-sm">{p.desc}</p>
                            <div className="flex flex-wrap gap-2 mt-auto">
                              {p.tags.map(t => <Tag key={t}>{t}</Tag>)}
                            </div>
                          </div>
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                  <motion.a
                    variants={itemVariants}
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/15 p-8 text-center text-slate-400 hover:border-teal-500/50 hover:text-teal-400 transition-all min-h-[200px]"
                  >
                    <Github size={28} />
                    <span className="font-medium">More on GitHub</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                </motion.div>
              </section>

              {/* CERTIFICATES */}
              <section id="certificates" className="mb-40 scroll-mt-24">
                <SectionTitle title="Certificates" subtitle="Click any of them to see the full certificate, download it, or check it with the issuer." />
                <motion.div {...stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {CERTIFICATES.map(cert => (
                    <motion.div key={cert.name} variants={itemVariants} whileHover={{ y: -4 }}>
                      <SpotlightCard className="h-full group cursor-pointer">
                        <button type="button" onClick={() => setViewing(certItem(cert))} className="block w-full text-left">
                          <div className="aspect-[1.414] overflow-hidden border-b border-white/10 bg-white/[0.03] p-5">
                            <img src={cert.preview} alt="" loading="lazy" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" />
                          </div>
                          <div className="p-5 flex items-center gap-4">
                            <div className="p-3 rounded-lg bg-teal-500/10 text-teal-400 group-hover:bg-teal-500/20 transition-colors">
                              <Award size={20} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-slate-200 group-hover:text-teal-300 transition-colors">{cert.name}</h4>
                              <p className="text-xs text-slate-500">{cert.issuer} • {cert.date}</p>
                            </div>
                            <Eye size={16} className="text-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </button>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </motion.div>
              </section>

              {/* CONTACT */}
              <section id="contact" className="mb-24 scroll-mt-24">
                <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                  <SpotlightCard>
                    <div className="relative p-10 md:p-16 text-center">
                      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
                      <h2 className="relative text-4xl md:text-5xl font-bold text-white mb-4">Let's build something.</h2>
                      <p className="relative text-slate-400 max-w-xl mx-auto mb-10">
                        Hiring, or have a project in mind? Send me an email and I'll get back to you.
                      </p>

                      <div className="relative flex flex-wrap justify-center gap-3 mb-10">
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="flex items-center gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white px-7 py-3 rounded-lg font-bold transition-all shadow-lg shadow-teal-500/30 hover:shadow-teal-500/50 group"
                        >
                          <Mail size={18} /> {PROFILE.email}
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <button onClick={copyEmail} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/50 text-slate-200 px-5 py-3 rounded-lg font-medium transition-all">
                          {copied ? <><Check size={16} className="text-teal-400" /> Copied!</> : <><Copy size={16} /> Copy email</>}
                        </button>
                      </div>

                      <div className="relative flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
                        <span className="inline-flex items-center gap-1.5 text-slate-500"><MapPin size={15} /> {PROFILE.location}</span>
                        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-teal-400 transition-colors"><Linkedin size={15} /> LinkedIn</a>
                        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-300 hover:text-teal-400 transition-colors"><Github size={15} /> GitHub</a>
                        <a href={PROFILE.cv} download={PROFILE.cvDownloadName} className="inline-flex items-center gap-1.5 text-slate-300 hover:text-teal-400 transition-colors"><Download size={15} /> Download CV</a>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              </section>

              {/* FOOTER */}
              <footer className="pt-10 border-t border-white/5 text-center text-slate-600 text-sm">
                <p>Designed & built by Christophe Gakwaya.</p>
                <p className="mt-2">Kigali, Rwanda • {new Date().getFullYear()}</p>
              </footer>

            </main>
          </motion.div>
        )}
      </div>
    </MotionConfig>
  );
}
