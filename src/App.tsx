/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useState, ReactNode, FormEvent } from "react";
import { 
  Cpu, 
  Code2, 
  Monitor, 
  Terminal, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  ExternalLink,
  ChevronRight,
  Github,
  Linkedin,
  Server,
  CheckCircle2,
  Loader2
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const accessKey = (import.meta as any).env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setError("Web3Forms Access Key is missing. Please configure VITE_WEB3FORMS_ACCESS_KEY.");
      setIsSubmitting(false);
      return;
    }

    formData.append("access_key", accessKey);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setIsSubmitted(true);
        e.currentTarget.reset();
        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        setError(data.message || "Submission failed. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen selection:bg-blue-500/30 selection:text-white">
      {/* Technical Background */}
      <div className="fixed inset-0 tech-grid z-0 opacity-40" />
      <div className="scanline z-0" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border-subtle bg-surface/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand rounded-sm flex items-center justify-center">
              <span className="text-surface font-display font-bold text-lg">R</span>
            </div>
            <span className="font-display font-bold text-white tracking-widest uppercase text-sm">Akbar</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest">
            <a href="#about" className="hover:text-brand transition-colors">01. About</a>
            <a href="#skills" className="hover:text-brand transition-colors">02. Skills</a>
            <a href="#contact" className="hover:text-brand transition-colors">03. Contact</a>
          </div>
          <div className="text-[10px] font-mono text-gray-500 uppercase tracking-tighter">
            System Status: <span className="text-green-500">Active</span>
          </div>
        </div>
      </nav>

      <main className="relative z-10 pt-16">
        {/* Hero Section */}
        <section className="min-h-[90vh] flex flex-col justify-center px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand/30 bg-brand/5 text-brand text-[10px] font-mono uppercase tracking-[0.2em] mb-6">
                <span className="inline-block w-2 h-2 rounded-full bg-brand animate-pulse" />
                Available for Remote & On-site
              </div>
              <h1 className="text-6xl md:text-8xl mb-6 leading-[0.9]">
                RABEET <br />
                <span className="text-brand">AKBAR</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 font-light max-w-xl mb-10 leading-relaxed">
                Electrical Engineer bridging the gap between <span className="text-white font-medium italic">Hardware Architecture</span> and <span className="text-white font-medium italic">Software Intelligence</span>.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#contact" 
                  className="bg-brand hover:bg-blue-600 text-white px-8 py-4 rounded-sm font-display font-bold uppercase tracking-widest text-sm transition-all flex items-center gap-3 active:scale-95"
                >
                  Initiate Link <ChevronRight size={18} />
                </a>
                <a 
                  href="#skills" 
                  className="border border-border-subtle hover:border-brand/50 text-white px-8 py-4 rounded-sm font-display font-bold uppercase tracking-widest text-sm transition-all flex items-center gap-3 backdrop-blur-sm"
                >
                  View Skillset
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative hidden lg:block"
            >
              {/* Abstract Tech Visual */}
              <div className="relative aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 rounded-full border-2 border-brand/20 border-dashed animate-[spin_20s_linear_infinite]" />
                <div className="absolute inset-4 rounded-full border border-gray-800 animate-[spin_15s_linear_infinite_reverse]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-4 gap-4">
                    {[...Array(16)].map((_, i) => (
                      <motion.div 
                        key={i}
                        animate={{ 
                          opacity: [0.1, 0.4, 0.1],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ 
                          duration: 2 + Math.random() * 2,
                          repeat: Infinity,
                          delay: Math.random() * 2
                        }}
                        className={`w-4 h-4 ${i % 3 === 0 ? 'bg-brand/40' : 'border border-gray-700'} rounded-[2px]`}
                      />
                    ))}
                  </div>
                </div>
                {/* Micro Details */}
                <div className="absolute top-0 right-0 font-mono text-[9px] text-gray-600 leading-none">
                  LOC: LHR_PK <br />
                  TZ: GMT+5 <br />
                  VER: 2026.05
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About / Stats Section */}
        <section id="about" className="py-32 px-6 border-y border-border-subtle bg-surface-soft/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12">
              <motion.div 
                {...fadeIn}
                whileInView="animate"
                className="space-y-6"
              >
                <div className="text-xs font-mono text-brand uppercase tracking-tighter mb-2">01. Identity</div>
                <h2 className="text-4xl">Background</h2>
                <div className="h-px w-12 bg-brand" />
                <p className="text-gray-400 leading-relaxed font-light">
                  A dedicated Electrical Engineer with a focus on creating integrated solutions. Based in <span className="text-white">Lahore, Pakistan</span>, I specialize in the intersection of embedded hardware and intelligent software systems.
                </p>
              </motion.div>

              <motion.div 
                {...fadeIn}
                whileInView="animate"
                transition={{ delay: 0.1 }}
                className="space-y-6"
              >
                <div className="text-xs font-mono text-brand uppercase tracking-tighter mb-2">02. Credentials</div>
                <h2 className="text-4xl">Education</h2>
                <div className="h-px w-12 bg-brand" />
                <div className="space-y-4 text-gray-400">
                  <div>
                    <h4 className="text-white font-bold text-lg mb-1">Bachelor of Electrical Engineering</h4>
                    <p className="text-sm">Focused on Signal Processing & Systems Integration</p>
                  </div>
                  <div className="flex items-center gap-3 text-sm pt-4">
                    <Globe size={16} className="text-brand" />
                    <span>Multilingual: Urdu & English</span>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                {...fadeIn}
                whileInView="animate"
                transition={{ delay: 0.2 }}
                className="space-y-6"
              >
                <div className="text-xs font-mono text-brand uppercase tracking-tighter mb-2">03. Deployment</div>
                <h2 className="text-4xl">Availability</h2>
                <div className="h-px w-12 bg-brand" />
                <div className="space-y-4">
                  <div className="p-4 border border-border-subtle bg-surface rounded-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono uppercase text-gray-500 tracking-widest">Remote Ready</span>
                      <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                    </div>
                    <p className="text-sm text-gray-400">Equipped for global collaboration</p>
                  </div>
                  <div className="p-4 border border-border-subtle bg-surface rounded-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono uppercase text-gray-500 tracking-widest">On-Site Lahore</span>
                      <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                    </div>
                    <p className="text-sm text-gray-400">Available for local physical infrastructure projects</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-20 text-center">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="inline-block text-xs font-mono text-brand uppercase tracking-[1em] mb-4"
              >
                Tech Stack
              </motion.div>
              <h2 className="text-5xl md:text-6xl">CORE EXPERTISE</h2>
            </div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              <SkillCard 
                icon={<Monitor className="text-brand" size={32} />}
                title="Computer Vision"
                description="Visual data extraction, object detection, and automated inspection systems using industrial-grade frameworks."
                tags={["OpenCV", "Neural Nets", "Processing"]}
              />
              <SkillCard 
                icon={<Terminal className="text-brand" size={32} />}
                title="Linux Systems"
                description="Server orchestration, kernel-level tinkering, and high-performance environment management."
                tags={["Shell", "Kernel", "Networking"]}
              />
              <SkillCard 
                icon={<Cpu className="text-brand" size={32} />}
                title="Embedded Systems"
                description="Firmware architecture and hardware-software co-design for real-time control applications."
                tags={["C/C++", "RTOS", "Circuits"]}
              />
              <SkillCard 
                icon={<Code2 className="text-brand" size={32} />}
                title="Full Stack Dev"
                description="Building scalable software architectures from resilient backends to pixel-perfect frontends."
                tags={["React", "Node.js", "Cloud"]}
              />
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 bg-brand/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent" />
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl mb-8">GET IN <br /><span className="text-brand italic">TOUCH</span></h2>
              <p className="text-gray-400 text-lg mb-12 font-light leading-relaxed">
                Whether you have a complex engineering problem or a forward-thinking software project, I'm ready to collaborate. Let's build something exceptional.
              </p>
              
              <div className="space-y-8">
                <ContactItem 
                  icon={<Mail />} 
                  label="Transmission Point" 
                  value="rabeetakbar0@gmail.com" 
                  href="mailto:rabeetakbar0@gmail.com"
                />
                <ContactItem 
                  icon={<Phone />} 
                  label="Direct Line" 
                  value="03238419737" 
                  href="tel:03238419737"
                />
                <ContactItem 
                  icon={<MapPin />} 
                  label="Geographic Base" 
                  value="Lahore, Pakistan" 
                />
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-12 border border-border-subtle bg-surface shadow-2xl rounded-sm relative"
            >
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-4"
                  >
                    <CheckCircle2 size={32} />
                  </motion.div>
                  <h3 className="text-2xl font-display uppercase tracking-widest">Transmission Successful</h3>
                  <p className="text-gray-400 font-light">Your message has been received. I will review the technical payload and get back to you shortly.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-brand font-mono text-xs uppercase tracking-widest hover:underline pt-4"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Subject Name</label>
                    <input 
                      name="name"
                      required
                      className="w-full bg-surface-soft border border-border-subtle p-4 text-white focus:border-brand transition-colors outline-none rounded-sm" 
                      placeholder="Identification..." 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Return Address</label>
                    <input 
                      name="email"
                      type="email"
                      required
                      className="w-full bg-surface-soft border border-border-subtle p-4 text-white focus:border-brand transition-colors outline-none rounded-sm" 
                      placeholder="email@server.com" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-mono tracking-widest text-gray-500">Data Payload</label>
                    <textarea 
                      name="message"
                      required
                      rows={4} 
                      className="w-full bg-surface-soft border border-border-subtle p-4 text-white focus:border-brand transition-colors outline-none rounded-sm resize-none" 
                      placeholder="Message details..." 
                    />
                  </div>
                  
                  {error && (
                    <div className="text-red-400 text-[10px] font-mono p-3 bg-red-500/5 border border-red-500/20">
                      ERR: {error}
                    </div>
                  )}

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand hover:bg-blue-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white p-4 font-display font-bold uppercase tracking-widest text-sm transition-all active:scale-[0.98] flex items-center justify-center gap-3"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        Processing...
                      </>
                    ) : "Transmit Message"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border-subtle bg-surface relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="text-white font-display font-bold tracking-widest uppercase text-xs">Rabeet Akbar</div>
            <div className="h-4 w-px bg-gray-800" />
            <div className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">© 2026 Internal Archive</div>
          </div>
          
          <div className="flex gap-6">
            <SocialIcon icon={<Github size={20} />} href="#" />
            <SocialIcon icon={<Linkedin size={20} />} href="#" />
            <SocialIcon icon={<Globe size={20} />} href="#" />
          </div>

          <div className="text-[10px] font-mono text-gray-600 uppercase tracking-tighter">
            Build: Release_v2.4.0_Stable
          </div>
        </div>
      </footer>
    </div>
  );
}

function SkillCard({ icon, title, description, tags }: { icon: ReactNode; title: string; description: string; tags: string[] }) {
  return (
    <motion.div 
      variants={fadeIn}
      className="p-8 border border-border-subtle bg-surface-soft/30 hover:border-brand/40 transition-all group overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        {icon}
      </div>
      <div className="mb-6 relative z-10">{icon}</div>
      <h3 className="text-xl mb-3">{title}</h3>
      <p className="text-sm text-gray-400 mb-6 font-light leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="text-[9px] font-mono uppercase tracking-widest text-gray-500 border border-border-subtle px-2 py-1">
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function ContactItem({ icon, label, value, href }: { icon: ReactNode; label: string; value: string; href?: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 border border-border-subtle bg-surface flex items-center justify-center text-brand rounded-sm shrink-0">
        {icon}
      </div>
      <div className="space-y-1">
        <div className="text-[10px] font-mono uppercase text-gray-500 tracking-widest">{label}</div>
        {href ? (
          <a href={href} className="text-lg text-white hover:text-brand transition-colors flex items-center gap-2 group">
            {value} <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        ) : (
          <div className="text-lg text-white">{value}</div>
        )}
      </div>
    </div>
  );
}

function SocialIcon({ icon, href }: { icon: ReactNode; href: string }) {
  return (
    <a href={href} className="text-gray-500 hover:text-brand transition-colors p-2 border border-transparent hover:border-border-subtle rounded-sm">
      {icon}
    </a>
  );
}
