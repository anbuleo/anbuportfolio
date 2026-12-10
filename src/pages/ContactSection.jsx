import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import { Send, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/Icons';

const EMAIL = 'anbuliyon@gmail.com';
const PHONE_DISPLAY = '+91 90032 41548';
const PHONE_LINK = '+919003241548';

const contactItems = [
  { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, tint: 'primary' },
  { icon: Phone, label: 'Phone', value: PHONE_DISPLAY, href: `tel:${PHONE_LINK}`, tint: 'secondary' },
  { icon: MapPin, label: 'Location', value: 'Tamil Nadu, India · Open to remote worldwide', tint: 'accent' },
];

// Full class names (not built from strings) so Tailwind includes them in the build.
const tintClasses = {
  primary: { box: 'bg-primary/10 group-hover:bg-primary/20', icon: 'text-primary' },
  secondary: { box: 'bg-secondary/10 group-hover:bg-secondary/20', icon: 'text-secondary' },
  accent: { box: 'bg-accent/10 group-hover:bg-accent/20', icon: 'text-accent' },
};

const inputClass =
  'w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all';

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  // No backend: compose the message in the visitor's own email app.
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = form.subject || `Project inquiry from ${form.name}`;
    const body = `${form.message}\n\n${form.name}\n${form.email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="container mx-auto px-4 max-w-5xl">
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">Let&apos;s Work Together</h2>
            <p className="mt-4 text-foreground-muted text-lg max-w-2xl mx-auto">
              Hiring for a remote role, need a contract developer or have a project in mind? I usually reply within a day.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="md:col-span-2 space-y-6">
            {contactItems.map(({ icon: Icon, label, value, href, tint }, idx) => (
              <FadeIn key={label} direction="right" delay={0.1 + idx * 0.1}>
                <div className="glass-card p-6 flex items-start group">
                  <div className={`p-3 rounded-xl mr-4 transition-colors ${tintClasses[tint].box}`}>
                    <Icon className={`w-6 h-6 ${tintClasses[tint].icon}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-medium mb-1 text-base">{label}</h3>
                    {href ? (
                      <a href={href} className="text-foreground-muted hover:text-primary transition-colors break-words">{value}</a>
                    ) : (
                      <p className="text-foreground-muted">{value}</p>
                    )}
                  </div>
                </div>
              </FadeIn>
            ))}
            <FadeIn direction="right" delay={0.4}>
              <div className="flex gap-3">
                <a href="https://github.com/anbuleo" target="_blank" rel="noreferrer" aria-label="GitHub" className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-foreground-muted hover:text-white hover:border-primary/60 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/anbu-liyon-068352284" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-foreground-muted hover:text-white hover:border-primary/60 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-3">
            <FadeIn direction="left" delay={0.2}>
              <div className="glass-card p-8">
                <form className="space-y-6" onSubmit={onSubmit}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="c-name" className="text-sm font-medium text-foreground-muted">Name</label>
                      <input id="c-name" type="text" required autoComplete="name" value={form.name} onChange={update('name')} className={inputClass} placeholder="Your name" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="c-email" className="text-sm font-medium text-foreground-muted">Email</label>
                      <input id="c-email" type="email" required autoComplete="email" value={form.email} onChange={update('email')} className={inputClass} placeholder="you@company.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="c-subject" className="text-sm font-medium text-foreground-muted">Subject</label>
                    <input id="c-subject" type="text" value={form.subject} onChange={update('subject')} className={inputClass} placeholder="Remote role / contract / project" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="c-message" className="text-sm font-medium text-foreground-muted">Message</label>
                    <textarea id="c-message" rows="5" required value={form.message} onChange={update('message')} className={`${inputClass} resize-none`} placeholder="Tell me about the role or project..." />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-primary hover:bg-primary-light text-white font-bold rounded-xl transition-colors flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] group"
                  >
                    Send Message <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.button>
                  <AnimatePresence>
                    {sent && (
                      <motion.p
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-sm text-foreground-muted"
                        role="status"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        Your email app should open with the message ready. If it doesn&apos;t, write to {EMAIL}.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
