import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin, GitFork, Link, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSent(true);
      setLoading(false);
      setForm({ name: "", email: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-28" style={{ zIndex: 1 }}>
      <div className="max-w-5xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-electric-400 text-sm tracking-widest uppercase">Let's Talk</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-lg mx-auto">
            Open to full-time roles, internships, and exciting collaborations.
            Let's build something great together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {[
              { icon: Mail, label: "Email", value: "tanujamadasu09@gmail.com", href: "mailto:tanujamadasu09@gmail.com" },
              { icon: MapPin, label: "Location", value: "Andhra Pradesh, India", href: null },
              { icon: GitFork, label: "GitHub", value: "github.com/tanuja", href: "https://github.com/Tanuja-1709" },
              { icon: Link, label: "LinkedIn", value: "linkedin.com/in/tanuja", href: "https://linkedin.com/in/tanuja-madasu" },
            ].map(({ icon: Icon, label, value, href }) => (
              <motion.div
                key={label}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5 glass-hover"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-electric-400/20 to-violet-400/20 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-electric-400" />
                </div>
                <div>
                  <div className="text-slate-500 text-xs font-mono uppercase tracking-wide">{label}</div>
                  {href ? (
                    <a href={href} className="text-slate-300 text-sm hover:text-electric-400 transition-colors font-medium">
                      {value}
                    </a>
                  ) : (
                    <span className="text-slate-300 text-sm font-medium">{value}</span>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8 border border-white/5">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle size={48} className="text-emerald-400 mb-4" />
                  <h3 className="font-display font-bold text-xl text-white mb-2">Message Sent!</h3>
                  <p className="text-slate-500">Thanks for reaching out. I'll get back to you soon.</p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 px-5 py-2 text-sm glass border border-electric-400/30 text-electric-400 rounded-lg hover:bg-electric-400/10 transition-all"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-slate-400 text-xs font-mono uppercase tracking-wide mb-2">Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 placeholder-slate-600 text-sm focus:outline-none focus:border-electric-400/50 focus:bg-electric-400/5 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs font-mono uppercase tracking-wide mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 placeholder-slate-600 text-sm focus:outline-none focus:border-electric-400/50 focus:bg-electric-400/5 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 text-xs font-mono uppercase tracking-wide mb-2">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about the opportunity or project..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 placeholder-slate-600 text-sm focus:outline-none focus:border-electric-400/50 focus:bg-electric-400/5 transition-all resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(56,189,248,0.25)" }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-electric-500 to-violet-500 text-white font-medium flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-electric-500/20 transition-all"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
