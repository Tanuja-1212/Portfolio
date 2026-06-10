import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "../data/portfolio";
import { CheckCircle2, Briefcase } from "lucide-react";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="experience" className="relative py-28" style={{ zIndex: 1 }}>
      <div className="max-w-4xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-electric-400 text-sm tracking-widest uppercase">Career</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-electric-400/50 via-violet-400/30 to-transparent hidden md:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative md:pl-20"
              >
                {/* Dot */}
                <div className={`absolute left-6 top-8 w-5 h-5 rounded-full border-2 hidden md:flex items-center justify-center
                  ${exp.color === "electric" ? "border-electric-400 bg-electric-400/20" : "border-violet-400 bg-violet-400/20"}`}>
                  <div className={`w-2 h-2 rounded-full ${exp.color === "electric" ? "bg-electric-400" : "bg-violet-400"}`} />
                </div>

                <motion.div
                  whileHover={{ y: -4 }}
                  className="glass glass-hover rounded-2xl p-8 border border-white/5 transition-all duration-300"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase size={16} className={exp.color === "electric" ? "text-electric-400" : "text-violet-400"} />
                        <span className={`text-xs font-mono uppercase tracking-widest ${exp.color === "electric" ? "text-electric-400" : "text-violet-400"}`}>
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-xl text-white">{exp.title}</h3>
                      <p className="text-slate-400 font-medium">{exp.company}</p>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-xs font-mono glass border ${
                      exp.color === "electric" ? "border-electric-400/30 text-electric-300" : "border-violet-400/30 text-violet-300"
                    }`}>
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-slate-400 mb-5 leading-relaxed">{exp.description}</p>

                  <div className="space-y-2 mb-6">
                    {exp.achievements.map((a, j) => (
                      <div key={j} className="flex items-start gap-2 text-sm text-slate-400">
                        <CheckCircle2 size={15} className={`mt-0.5 shrink-0 ${exp.color === "electric" ? "text-electric-400" : "text-violet-400"}`} />
                        <span>{a}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-slate-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
