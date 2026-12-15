import { useState, FormEvent } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { UMER_PROFILE } from '../data/umerData';

export function ContactAndFooter() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const copyEmail = () => {
    navigator.clipboard?.writeText(UMER_PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Project Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${UMER_PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <section
        id="contact"
        className="py-24 md:py-32 bg-[#050914] border-b border-white/10 relative z-10"
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-wider text-[#00E5FF] mb-3">
                05 · Connect &amp; Deploy
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-[#EDF2FA] leading-tight">
                Ready to ship your next{' '}
                <span className="font-serif italic font-normal text-[#FFB020]">
                  web or AI product.
                </span>
              </h2>
              <p className="mt-5 text-sm md:text-base text-[#8B9BB4] max-w-lg leading-relaxed">
                Available for Full-Stack Web Engineering, Computer Vision / ML Integrations, AWS
                Cloud Architectures, and remote software roles.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${UMER_PROFILE.email}`}
                    className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0B1221] border border-[#00E5FF]/25 hover:border-[#00E5FF] text-sm font-mono text-[#EDF2FA]"
                  >
                    <Mail className="w-4 h-4 text-[#00E5FF]" />
                    <span>{UMER_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-white/8 hover:bg-white/15 text-xs font-mono text-[#EDF2FA] cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#00E5FF]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-[#8B9BB4]">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#FFB020]" />
                    {UMER_PROFILE.phone}
                  </span>
                  <a
                    href={UMER_PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#00E5FF]"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a
                    href={UMER_PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#00E5FF]"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  href={UMER_PROFILE.docs.webAndAiCv}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00E5FF] hover:bg-[#66f0ff] text-xs font-mono font-bold text-[#050914]"
                >
                  <Download className="w-3.5 h-3.5" />
                  Web &amp; AI Developer CV
                </a>
                <a
                  href={UMER_PROFILE.docs.webDevCv}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B1221] border border-[#FFB020]/40 hover:border-[#FFB020] text-xs font-mono text-[#FFB020]"
                >
                  <Download className="w-3.5 h-3.5" />
                  Web Developer CV
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                className="cmd-panel rounded-3xl p-6 md:p-8 space-y-4"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-[#00E5FF]">
                  Initialize Project Scope
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#050914] border border-white/15 text-sm text-[#EDF2FA] placeholder:text-[#8B9BB4]/60 focus:outline-none focus:border-[#00E5FF]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#050914] border border-white/15 text-sm text-[#EDF2FA] placeholder:text-[#8B9BB4]/60 focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
                <textarea
                  rows={4}
                  required
                  placeholder="Share details about your web platform, AI vision pipeline, or AWS cloud build..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#050914] border border-white/15 text-sm text-[#EDF2FA] placeholder:text-[#8B9BB4]/60 focus:outline-none focus:border-[#00E5FF]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00E5FF] hover:bg-[#66f0ff] text-[#050914] text-sm font-bold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{sent ? 'Mail Client Opened' : 'Transmit Inquiry'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#03060E] text-[#8B9BB4] py-8 relative z-10">
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div>© 2026 {UMER_PROFILE.fullName}. Built for speed, clarity &amp; scale.</div>
          <div>PentabyteX · Upwork Top Rated · MUET Jamshoro</div>
        </div>
      </footer>
    </>
  );
}
