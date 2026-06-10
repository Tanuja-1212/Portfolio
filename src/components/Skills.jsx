import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "../data/portfolio";

const categories = [
  { key: "languages", label: "Languages", color: "from-electric-400 to-cyan-400" },
  { key: "frameworks", label: "Frameworks & APIs", color: "from-violet-400 to-electric-400" },
  { key: "aiml", label: "AI / ML", color: "from-cyan-400 to-violet-400" },
  { key: "databases", label: "Databases", color: "from-electric-400 to-violet-400" },
  { key: "cloud", label: "Cloud & Enterprise", color: "from-violet-400 to-cyan-400" },
];

const allTags = [
  "Python", "Java", "FastAPI", "Django", "React.js",
  "HTML", "CSS", "MySQL", "PostgreSQL", "REST APIs", "JWT",
  "AWS", "TensorFlow", "Keras", "Scikit-Learn", "NLP",
  "Power Apps", "Power Automate", "SharePoint","Excel","Power BI","Machine Learning",
];

function SkillBar({ name, level, color, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between mb-1.5">
        <span className="text-slate-300 text-sm font-medium">{name}</span>
        <span className="text-slate-500 text-xs font-mono">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative py-28" style={{ zIndex: 1 }}>
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-electric-400 text-sm tracking-widest uppercase">Tech Stack</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            A curated set of technologies I use to build intelligent, scalable applications
          </p>
        </motion.div>

        {/* Tag cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-16"
        >
          {allTags.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 + i * 0.03 }}
              whileHover={{ scale: 1.08, y: -2 }}
              className="px-3 py-1.5 text-xs font-mono glass border border-white/10 rounded-full text-slate-300 hover:text-electric-400 hover:border-electric-400/30 cursor-default transition-all"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map(({ key, label, color }, ci) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + ci * 0.1 }}
              className="glass rounded-2xl p-6 border border-white/5 glass-hover"
            >
              <h3 className={`font-display font-semibold text-base mb-6 bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
                {label}
              </h3>
              <div className="space-y-4">
                {skills[key].map((s, i) => (
                  <SkillBar
                    key={s.name}
                    name={s.name}
                    level={s.level}
                    color={color}
                    delay={0.5 + ci * 0.1 + i * 0.08}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
