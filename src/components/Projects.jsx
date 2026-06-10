import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { projects } from "../data/portfolio";
import { GitFork, ExternalLink, ArrowRight } from "lucide-react";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="projects" className="relative py-28" style={{ zIndex: 1 }}>
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-electric-400 text-sm tracking-widest uppercase">Portfolio</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            Production-ready applications showcasing full-stack engineering and AI/ML capabilities
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="group glass glass-hover rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 flex flex-col"
            >
              {/* Header gradient */}
              <div className={`h-2 bg-gradient-to-r ${proj.gradient}`} />

              <div className="p-7 flex-1 flex flex-col">
                {/* Icon + category */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-3xl mb-2 block">{proj.icon}</span>
                    <span className={`text-xs font-mono px-3 py-1 rounded-full bg-gradient-to-r ${proj.gradient} bg-opacity-20 text-white/80 border border-white/10`}>
                      {proj.category}
                    </span>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <motion.a
                      href={proj.github}
                      whileHover={{ scale: 1.1 }}
                      className="p-2 glass rounded-lg border border-white/10 text-slate-400 hover:text-electric-400 transition-colors"
                    >
                      <GitFork size={16} />
                    </motion.a>
                    <motion.a
                      href={proj.demo}
                      whileHover={{ scale: 1.1 }}
                      
                    >
                      
                    </motion.a>
                  </div>
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-electric-400 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-1">{proj.description}</p>

                {/* Highlights */}
                <div className="grid grid-cols-2 gap-1.5 mb-5">
                  {proj.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-1.5 text-xs text-slate-500">
                      <ArrowRight size={11} className="text-electric-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-mono rounded-md bg-white/5 border border-white/8 text-slate-500"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
