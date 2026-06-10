import { motion } from "framer-motion";
import { GitFork, Link, Mail, Download, ChevronDown, Terminal,Phone } from "lucide-react";

const roles = ["Python Developer", "Full Stack Developer", "AI/ML Enthusiast"];

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {/* Radial gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #38bdf8, transparent)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #a78bfa, transparent)" }} />

      <div className="relative max-w-6xl mx-auto px-6 pt-28 pb-20 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-electric-400/20 mb-8"
        >
          <Terminal size={14} className="text-electric-400" />
          <span className="text-xs font-mono text-electric-400 tracking-widest uppercase">
            Available for opportunities
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl leading-none mb-6 tracking-tight"
        >
          <span className="text-white">Tanuja</span>
          <br />
          <span className="gradient-text">Madasu</span>
        </motion.h1>

        {/* Animated roles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-6"
        >
          {roles.map((role, i) => (
            <motion.span
              key={role}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.15 }}
              className="px-4 py-1.5 rounded-full text-sm font-mono font-medium glass border border-violet-400/20 text-violet-300"
            >
              {role}
            </motion.span>
          ))}
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="max-w-2xl text-slate-400 text-lg md:text-xl leading-relaxed mb-12 font-body"
        >
          CSE graduate crafting intelligent, scalable web applications and AI systems.
          Passionate about turning complex problems into elegant, user-centric solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          <motion.a
            href="/Tanuja_Madasu_Resume.pdf"
            download="Tanuja_Madasu_Resume.pdf"
            whileHover={{
              scale: 1.04,
              boxShadow: "0 0 40px rgba(56,189,248,0.3)",
            }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-electric-500 to-violet-500 text-white font-medium text-sm shadow-xl shadow-electric-500/25 transition-all"
            >
            <Download size={16} />
            Download Resume
          </motion.a>

          <motion.button
            onClick={() => scrollTo("contact")}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl glass border border-electric-400/30 text-electric-400 font-medium text-sm hover:border-electric-400/60 transition-all"
          >
            <Mail size={16} />
            Get in Touch
          </motion.button>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="flex items-center gap-4"
        >
          {[
            { icon: GitFork, label: "GitHub", href: "https://github.com/Tanuja-1709" },
            { icon: Link, label: "LinkedIn", href: "https://linkedin.com/in/tanuja-madasu" },
            { icon: Mail, label: "Email", href: "mailto:tanujamadasu09@gmail.com" },
            {icon: Phone,label: "Phone",href: "tel:+919347286431",},
          ].map(({ icon: Icon, label, href }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.1 }}
              className="p-3 glass rounded-xl border border-white/10 text-slate-400 hover:text-electric-400 hover:border-electric-400/30 transition-all"
              aria-label={label}
            >
              <Icon size={18} />
            </motion.a>
          ))}

          <div className="w-px h-8 bg-white/10 mx-2" />
          <span className="text-slate-600 text-xs font-mono">B.Tech CSE · CGPA 8.67</span>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          onClick={() => scrollTo("about")}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-600 hover:text-electric-400 transition-colors"
        >
          <ChevronDown size={24} />
        </motion.button>
      </div>
    </section>
  );
}
