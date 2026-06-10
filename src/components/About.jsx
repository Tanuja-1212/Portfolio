import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Brain, Rocket, Users } from "lucide-react";

const cards = [
  {
    icon: Code2,
    label: "Full Stack",
    desc: "End-to-end web applications with modern frameworks",
    color: "text-electric-400",
    bg: "from-electric-400/10 to-transparent",
  },
  {
    icon: Brain,
    label: "AI / ML",
    desc: "Deep learning models and intelligent data systems",
    color: "text-violet-400",
    bg: "from-violet-400/10 to-transparent",
  },
  {
    icon: Rocket,
    label: "Fast APIs",
    desc: "High-performance RESTful services and microservices",
    color: "text-cyan-400",
    bg: "from-cyan-400/10 to-transparent",
  },
  {
    icon: Users,
    label: "Collaboration",
    desc: "Agile teamwork and cross-functional communication",
    color: "text-emerald-400",
    bg: "from-emerald-400/10 to-transparent",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-28" style={{ zIndex: 1 }}>
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-electric-400 text-sm tracking-widest uppercase">About Me</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3">
            Building the <span className="gradient-text">Future</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-5"
          >
            <p className="text-slate-300 text-lg leading-relaxed">
              I'm a <span className="text-electric-400 font-medium">Computer Science & Engineering</span> graduate
              with a strong foundation in full-stack development and machine learning. My internship experience spans
              building enterprise-grade REST APIs and deploying deep learning models in real-world environments.
            </p>
            <p className="text-slate-400 leading-relaxed">
              During my time at <span className="text-violet-400 font-medium">Infosys Springboard</span>, I led the
              development of a Water Quality Monitoring Dashboard using FastAPI, React.js, and PostgreSQL with secure
              JWT-based RBAC — serving as the backbone of environmental data analytics for field teams.
            </p>
            <p className="text-slate-400 leading-relaxed">
              In parallel, I dived deep into AI/ML engineering, achieving <span className="text-cyan-400 font-medium">~90% accuracy</span> on
              a poultry disease detection system using VGG16 transfer learning. I'm passionate about bridging intelligent
              systems with elegant interfaces.
            </p>

            <div className="pt-4 grid grid-cols-3 gap-4">
              {[
                { value: "8.67", label: "CGPA" },
                { value: "2+", label: "Internships" },
                { value: "4+", label: "Projects" },
              ].map(({ value, label }) => (
                <div key={label} className="glass rounded-xl p-4 text-center border border-white/5">
                  <div className="font-display font-bold text-2xl gradient-text">{value}</div>
                  <div className="text-slate-500 text-xs mt-1 font-mono uppercase tracking-wide">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {cards.map(({ icon: Icon, label, desc, color, bg }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`glass glass-hover rounded-2xl p-6 border border-white/5 bg-gradient-to-br ${bg} cursor-default`}
              >
                <div className={`${color} mb-4`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-white font-display font-semibold text-lg mb-1">{label}</h3>
                <p className="text-slate-500 text-sm leading-snug">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
