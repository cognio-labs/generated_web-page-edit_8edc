import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Briefcase, 
  User, 
  ChevronDown, 
  Layers, 
  Cpu, 
  Globe,
  Send,
  Lock,
  Mail as MailIcon,
  ArrowRight,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Updated Data for Ashish ---
const PROFILE = {
  name: "Ashish",
  role: "Senior Full Stack Developer",
  bio: "Crafting immersive digital experiences through clean code and innovative design. Specialized in React ecosystems and scalable cloud architecture.",
  skills: [
    { name: "React / Next.js", level: 95, icon: <Code2 size={18} /> },
    { name: "TypeScript", level: 90, icon: <Layers size={18} /> },
    { name: "Node.js", level: 85, icon: <Cpu size={18} /> },
    { name: "Cloud Architecture", level: 80, icon: <Globe size={18} /> }
  ],
  projects: [
    {
      title: "Nexus Dashboard",
      desc: "A real-time analytics platform for SaaS metrics with integrated AI insights.",
      tech: ["Next.js", "Tailwind", "Prisma"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Ether Wallet",
      desc: "Secure cryptocurrency wallet interface with multi-chain support and NFT gallery.",
      tech: ["React Native", "Web3.js", "Framer Motion"],
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800"
    }
  ],
  experience: [
    {
      company: "TechFlow Systems",
      role: "Lead Frontend Engineer",
      period: "2021 - Present",
      desc: "Architected the core UI framework used by 50+ internal teams."
    },
    {
      company: "Creative Pulse",
      role: "Full Stack Developer",
      period: "2018 - 2021",
      desc: "Developed high-performance e-commerce solutions for global brands."
    }
  ]
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [authMode, setAuthMode] = useState(null); // 'login' | 'signup' | null

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavItem = ({ id, label }: { id: string, label: string }) => (
    <button 
      onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
      className={`px-4 py-2 text-sm font-medium transition-all duration-300 ${
        activeSection === id ? 'text-white' : 'text-orange-100/70 hover:text-white'
      }`}
    >
      {label}
    </button>
  );

  const AuthModal = ({ mode, onClose }: { mode: 'login' | 'signup', onClose: () => void }) => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white/20 backdrop-blur-2xl border border-white/30 p-8 rounded-[2.5rem] w-full max-w-md relative shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-white/70 hover:text-white">
          <X size={24} />
        </button>
        
        <h2 className="text-3xl font-black text-white mb-2">
          {mode === 'login' ? 'Welcome Back' : 'Join the Future'}
        </h2>
        <p className="text-orange-50/80 mb-8 font-medium">
          {mode === 'login' ? 'Enter your credentials to access your account.' : 'Create an account to start building with us.'}
        </p>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          {mode === 'signup' && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60" size={18} />
              <input type="text" placeholder="Full Name" className="w-full bg-white/10 border border-white/20 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:bg-white/20 placeholder-white/60 text-white font-medium" />
            </div>
          )}
          <div className="relative">
            <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60" size={18} />
            <input type="email" placeholder="Email Address" className="w-full bg-white/10 border border-white/20 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:bg-white/20 placeholder-white/60 text-white font-medium" />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60" size={18} />
            <input type="password" placeholder="Password" className="w-full bg-white/10 border border-white/20 rounded-2xl pl-12 pr-4 py-4 focus:outline-none focus:bg-white/20 placeholder-white/60 text-white font-medium" />
          </div>
          
          <button className="w-full py-4 bg-white text-[#FF6600] rounded-2xl font-black transition-all flex items-center justify-center gap-2 shadow-xl hover:scale-[1.02] mt-4">
            {mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setAuthMode(mode === 'login' ? 'signup' : 'login')}
            className="text-sm font-bold text-white/80 hover:text-white transition-colors"
          >
            {mode === 'login' ? "Don't have an account? Sign Up" : "Already have an account? Login"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-[#FF9933] text-white selection:bg-white/30 font-sans relative overflow-x-hidden">
      {/* Background Glassmorphism Layers - Bhagwa (Saffron) Theme */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#FF6600] rounded-full blur-[140px] opacity-60 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#FF8C00] rounded-full blur-[140px] opacity-60" />
        <div className="absolute top-[30%] left-[20%] w-[40%] h-[40%] bg-[#FF4500] rounded-full blur-[120px] opacity-30" />
        <div className="absolute inset-0 bg-white/5 backdrop-blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/10 backdrop-blur-xl border-b border-white/20 py-4' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-black tracking-tighter text-white drop-shadow-lg"
          >
            {PROFILE.name}.
          </motion.div>
          <div className="hidden md:flex items-center space-x-2">
            <NavItem id="home" label="Home" />
            <NavItem id="work" label="Work" />
            <NavItem id="about" label="About" />
            <NavItem id="contact" label="Contact" />
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setAuthMode('login')}
              className="text-sm font-bold px-4 py-2 hover:text-white transition-colors"
            >
              Login
            </button>
            <button 
              onClick={() => setAuthMode('signup')}
              className="text-sm font-bold px-5 py-2 bg-white text-[#FF6600] rounded-full hover:scale-105 transition-transform shadow-lg"
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Auth Modals */}
      <AnimatePresence>
        {authMode && <AuthModal mode={authMode} onClose={() => setAuthMode(null)} />}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 z-10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full shadow-lg">
              Available for new projects
            </span>
            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight text-white drop-shadow-2xl">
              I am <span className="text-orange-100 underline decoration-white/30">{PROFILE.name}</span>, building the future.
            </h1>
            <p className="text-lg md:text-xl text-orange-50 mb-10 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-sm">
              {PROFILE.bio}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="px-8 py-4 bg-white text-[#FF6600] rounded-2xl font-bold transition-all hover:scale-105 shadow-2xl shadow-orange-900/40">
                View My Work
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/30 rounded-2xl font-bold transition-all">
                Download Resume
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60"
        >
          <ChevronDown size={24} />
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="work" className="py-24 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div>
              <h2 className="text-4xl font-black text-white mb-4 drop-shadow-md">Selected Projects</h2>
              <p className="text-orange-50/80 font-medium">A collection of recent works and experiments.</p>
            </div>
            <button className="text-white font-bold flex items-center gap-2 hover:gap-3 transition-all bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10">
              View all projects <ExternalLink size={16} />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {PROFILE.projects.map((project, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2rem] overflow-hidden shadow-2xl"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-8">
                  <div className="flex gap-2 mb-4">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] font-black uppercase tracking-wider px-2 py-1 bg-white/20 rounded text-white">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-orange-50/80 mb-6 line-clamp-2 font-medium">{project.desc}</p>
                  <div className="flex gap-4">
                    <button className="p-3 bg-white/10 rounded-xl hover:bg-white hover:text-[#FF6600] transition-all">
                      <Github size={20} />
                    </button>
                    <button className="p-3 bg-white/10 rounded-xl hover:bg-white hover:text-[#FF6600] transition-all">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About & Skills Section */}
      <section id="about" className="py-24 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl font-black text-white mb-8 drop-shadow-md">Professional Journey</h2>
              <div className="space-y-8">
                {PROFILE.experience.map((exp, idx) => (
                  <div key={idx} className="relative pl-8 border-l-2 border-white/30">
                    <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
                    <span className="text-sm text-orange-100 font-bold mb-1 block">{exp.period}</span>
                    <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                    <p className="text-orange-50 font-semibold mb-2">{exp.company}</p>
                    <p className="text-orange-50/70 text-sm leading-relaxed">{exp.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-2xl p-8 md:p-12 rounded-[2.5rem] border border-white/20 shadow-2xl">
              <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                <Code2 className="text-white" /> Technical Expertise
              </h3>
              <div className="space-y-6">
                {PROFILE.skills.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="flex items-center gap-2 text-sm font-bold text-white">
                        {skill.icon} {skill.name}
                      </span>
                      <span className="text-xs text-white/80 font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        className="h-full bg-white rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/10 rounded-2xl border border-white/10 text-center">
                  <div className="text-3xl font-black text-white mb-1">5+</div>
                  <div className="text-[10px] text-white/70 uppercase tracking-widest font-bold">Years Exp.</div>
                </div>
                <div className="p-4 bg-white/10 rounded-2xl border border-white/10 text-center">
                  <div className="text-3xl font-black text-white mb-1">40+</div>
                  <div className="text-[10px] text-white/70 uppercase tracking-widest font-bold">Projects</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 relative z-10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 drop-shadow-md">Let's build something <span className="text-orange-100">extraordinary</span>.</h2>
          <p className="text-orange-50 font-medium mb-12 text-lg">
            Currently open to freelance opportunities and full-time roles.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <a href="mailto:hello@ashish.dev" className="p-6 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 hover:bg-white/20 transition-all group">
              <Mail className="mx-auto mb-4 text-white group-hover:scale-110 transition-transform" />
              <div className="text-sm font-bold text-white">Email Me</div>
              <div className="text-xs text-orange-50/70 mt-1 font-medium">hello@ashish.dev</div>
            </a>
            <div className="p-6 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 hover:bg-white/20 transition-all group">
              <Briefcase className="mx-auto mb-4 text-white group-hover:scale-110 transition-transform" />
              <div className="text-sm font-bold text-white">Location</div>
              <div className="text-xs text-orange-50/70 mt-1 font-medium">Remote / India</div>
            </div>
            <div className="p-6 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 hover:bg-white/20 transition-all group">
              <User className="mx-auto mb-4 text-white group-hover:scale-110 transition-transform" />
              <div className="text-sm font-bold text-white">Social</div>
              <div className="text-xs text-orange-50/70 mt-1 font-medium">@ashish_dev</div>
            </div>
          </div>

          <form className="max-w-xl mx-auto space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Name" className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-4 focus:outline-none focus:bg-white/20 placeholder-white/60 text-white font-medium transition-all" />
              <input type="email" placeholder="Email" className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-4 focus:outline-none focus:bg-white/20 placeholder-white/60 text-white font-medium transition-all" />
            </div>
            <textarea placeholder="Message" rows={4} className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-4 focus:outline-none focus:bg-white/20 placeholder-white/60 text-white font-medium transition-all resize-none"></textarea>
            <button className="w-full py-5 bg-white text-[#FF6600] rounded-2xl font-black transition-all flex items-center justify-center gap-2 shadow-2xl hover:scale-[1.02]">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/20 relative z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white/70 text-sm font-bold">
            © {new Date().getFullYear()} {PROFILE.name}. Built with Passion & Bhagwa Glassmorphism.
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors font-bold">Privacy Policy</a>
            <a href="#" className="text-sm text-white/70 hover:text-white transition-colors font-bold">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}