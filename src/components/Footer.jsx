import { motion } from "framer-motion";
import { GitFork, Link, Mail, Heart, Code2 } from "lucide-react";

const links = ["About", "Skills", "Experience", "Projects", "Certifications", "Education", "Contact"];

export default function Footer() {
  const scrollTo = (id) =>
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/5 py-16" style={{ zIndex: 1 }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="font-display font-bold text-2xl mb-3">
              <span className="gradient-text">Tanuja</span>{" "}
              <span className="text-slate-500 font-mono text-sm">Madasu</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              CSE graduate · Python & Full Stack Developer · AI/ML Enthusiast.
              Building intelligent software for the real world.
            </p>
            <div className="flex gap-3 mt-5">
              {[
                { icon: GitFork, href: "https://github.com/Tanuja-1709", label: "GitHub" },
                { icon: Link, href: "https://linkedin.com/in/tanuja-madasu", label: "LinkedIn" },
                { icon: Mail, href: "mailto:tanujamadasu09@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="p-2.5 glass rounded-lg border border-white/10 text-slate-500 hover:text-electric-400 hover:border-electric-400/30 transition-all"
                  aria-label={label}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-slate-400 text-xs font-mono uppercase tracking-widest mb-5">Navigation</h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(link)}
                    className="text-slate-500 hover:text-electric-400 text-sm transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick stats */}
          <div>
            <h3 className="text-slate-400 text-xs font-mono uppercase tracking-widest mb-5">Quick Facts</h3>
            <div className="space-y-3">
              {[
                { label: "Degree", value: "B.Tech CSE" },
                { label: "CGPA", value: "8.67 / 10" },
                { label: "Focus", value: "Full Stack + AI/ML" },
                { label: "Status", value: "Open to Work" },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between text-sm border-b border-white/5 pb-2">
                  <span className="text-slate-600 font-mono">{label}</span>
                  <span className="text-slate-400">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-1.5 text-slate-600 text-xs">
            <span>© 2025 Tanuja Madasu · Made with</span>
            <Heart size={11} className="text-red-500 fill-red-500" />
          </div>
        </div>
      </div>
    </footer>
  );
}
