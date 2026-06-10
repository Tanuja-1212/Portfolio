import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education } from "../data/portfolio";
import { GraduationCap, Star, BookOpen } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="education" className="relative py-28" style={{ zIndex: 1 }}>
      <div className="max-w-4xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-electric-400 text-sm tracking-widest uppercase">Academic</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3">
            <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="glass rounded-3xl p-10 border border-white/5 relative overflow-hidden"
        >
          {/* Decorative gradient */}
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-5 blur-3xl pointer-events-none"
            style={{ background: "radial-gradient(circle, #38bdf8, transparent)" }} />

          <div className="relative flex flex-col md:flex-row gap-8 items-start">
            {/* Icon */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-electric-400/20 to-violet-400/20 border border-electric-400/20 flex items-center justify-center shrink-0">
              <GraduationCap size={36} className="text-electric-400" />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-display font-bold text-2xl text-white">{education.degree}</h3>
                  <p className="text-electric-400 font-medium mt-1">{education.institution}</p>
                  <p className="text-slate-500 text-sm font-mono mt-1">{education.year}</p>
                </div>

                <div className="glass rounded-2xl px-6 py-4 border border-violet-400/20 text-center">
                  <div className="flex items-center gap-1.5 justify-center">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="font-display font-bold text-3xl gradient-text">{education.cgpa}</span>
                  </div>
                  <div className="text-slate-500 text-xs font-mono mt-1 uppercase tracking-wide">CGPA</div>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen size={16} className="text-violet-400" />
                  <span className="text-slate-400 text-sm font-medium">Key Coursework</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {education.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-3 py-1.5 text-xs font-mono rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-violet-300 hover:border-violet-400/30 transition-colors cursor-default"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-8 pt-6 border-t border-white/5">
            <div className="flex justify-between text-xs font-mono text-slate-500 mb-2">
              <span>Academic Performance</span>
              <span>{education.cgpa} / 10.0</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={inView ? { width: `${(parseFloat(education.cgpa) / 10) * 100}%` } : {}}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-electric-400 to-violet-400"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
