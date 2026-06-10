import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { certifications } from "../data/portfolio";
import { Award } from "lucide-react";

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="certifications" className="relative py-28" style={{ zIndex: 1 }}>
      <div className="max-w-5xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-electric-400 text-sm tracking-widest uppercase">Credentials</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3">
            Certifications & <span className="gradient-text">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass glass-hover rounded-2xl p-6 border border-white/5 text-center group transition-all duration-300"
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${cert.color} bg-opacity-10 flex items-center justify-center text-3xl`}
                style={{ background: `linear-gradient(135deg, rgba(56,189,248,0.1), rgba(167,139,250,0.1))` }}>
                {cert.icon}
              </div>

              <div className={`w-10 h-10 mx-auto mb-4 rounded-full bg-gradient-to-br ${cert.color} p-2.5 -mt-6 shadow-lg`}>
                <Award size={20} className="text-white" />
              </div>

              <h3 className="font-display font-semibold text-sm text-white mb-2 leading-tight">
                {cert.name}
              </h3>
              <p className="text-slate-500 text-xs font-mono">{cert.issuer}</p>
              <span className={`inline-block mt-3 px-3 py-1 text-xs font-mono rounded-full bg-gradient-to-r ${cert.color} text-white/90`}>
                {cert.year}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
