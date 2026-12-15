import { ArrowRight, Award, Download, Github, Globe, Linkedin, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { UMER_PROFILE } from '../data/umerData';

interface HeroCommandProps {
  onExploreSystems: () => void;
  onExploreCommercial: () => void;
}

export function HeroCommand({ onExploreSystems, onExploreCommercial }: HeroCommandProps) {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 border-b border-[#00E5FF]/12 blueprint-grid"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Command Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0B1221] border border-[#00E5FF]/30 text-[11px] font-mono text-[#00E5FF] mb-6"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>UPWORK TOP RATED · 100% JOB SUCCESS</span>
              <span className="text-white/25">|</span>
              <span className="text-[#FFB020]">CHAIR, ACM MUET · MLSA BETA</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.03em] text-[#EDF2FA] leading-[1.03]"
            >
              Building{' '}
              <span className="font-serif italic font-normal text-[#00E5FF]">
                real-time vision AI,
              </span>{' '}
              auto-scaling clouds &amp;{' '}
              <span className="font-serif italic font-normal text-[#FFB020]">
                high-converting
              </span>{' '}
              web platforms.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-6 text-base md:text-lg text-[#8B9BB4] max-w-2xl leading-relaxed"
            >
              I&apos;m <strong className="text-[#EDF2FA] font-semibold">{UMER_PROFILE.fullName}</strong> —
              Web &amp; AI Developer at <strong className="text-[#EDF2FA]">PentabyteX (USA, Remote)</strong>{' '}
              and Top Rated Engineer on Upwork. From 99.5% mAP YOLO edge cameras on{' '}
              <span className="text-[#00E5FF]">Raspberry Pi 4</span> and conversational{' '}
              <span className="text-[#FFB020]">Blender 3D CAD</span> generators to multi-AZ AWS
              e-commerce and live US commercial websites, I ship end-to-end software built for
              production.
            </motion.p>

            {/* Primary CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onExploreSystems}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00E5FF] hover:bg-[#66f0ff] text-[#050914] text-sm font-bold transition-all shadow-lg shadow-[#00E5FF]/20 cursor-pointer"
              >
                <span>Inspect AI &amp; Cloud Systems</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreCommercial}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#0B1221] hover:bg-[#101A30] border border-[#FFB020]/35 text-[#EDF2FA] text-sm font-semibold transition-colors cursor-pointer"
              >
                <Globe className="w-4 h-4 text-[#FFB020]" />
                <span>5 Commercial Web Builds</span>
              </button>

              <a
                href={UMER_PROFILE.docs.webAndAiCv}
                download
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:border-[#00E5FF] text-xs font-mono text-[#EDF2FA] transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#00E5FF]" />
                <span>Web &amp; AI CV</span>
              </a>

              <a
                href={UMER_PROFILE.docs.webDevCv}
                download
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:border-[#FFB020] text-xs font-mono text-[#EDF2FA] transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#FFB020]" />
                <span>Web Dev CV</span>
              </a>
            </motion.div>

            {/* Links */}
            <div className="mt-7 flex flex-wrap items-center gap-5 text-xs font-mono text-[#8B9BB4]">
              <a
                href={UMER_PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#00E5FF] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>github.com/umermuhammed</span>
              </a>
              <a
                href={UMER_PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#00E5FF] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>linkedin.com/in/umermuhammed</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-[#EDF2FA]/75">
                <Award className="w-3.5 h-3.5 text-[#FFB020]" />
                <span>MUET B.E. CSE · CGPA 3.38</span>
              </span>
            </div>
          </div>

          {/* Right Viewport Bento */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="cmd-panel rounded-3xl p-5 md:p-6 relative"
            >
              {/* Top HUD Bar */}
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10 font-mono text-[11px] text-[#8B9BB4]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
                  <span>SYS.PROFILE // UMER SHAIKH</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-[#FFB020]/15 text-[#FFB020]">
                  PENTABYTEX · UPWORK
                </span>
              </div>

              {/* Cutout Portrait Frame */}
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#0E1B36] via-[#0A1326] to-[#050914] border border-[#00E5FF]/20 pt-5 px-4">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30 blueprint-grid"
                />
                <img
                  src={UMER_PROFILE.cutout}
                  alt={UMER_PROFILE.fullName}
                  className="relative z-10 w-full max-h-[340px] object-contain mx-auto drop-shadow-[0_12px_32px_rgba(0,229,255,0.22)]"
                />
                <div className="relative z-20 -mx-4 px-4 py-3 bg-[#050914]/90 border-t border-[#00E5FF]/20 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-mono text-[#00E5FF]">
                      FULL-STACK WEB · COMPUTER VISION · AWS
                    </div>
                    <div className="text-xs text-[#EDF2FA] mt-0.5">
                      React · Next.js · Python · Django · YOLO · Three.js
                    </div>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-md bg-[#00E5FF]/15 border border-[#00E5FF]/35 text-[#00E5FF] font-mono text-[11px]">
                    20+ Shipped
                  </span>
                </div>
              </div>

              {/* 4 Telemetry Metrics */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                {UMER_PROFILE.heroStats.map((st) => (
                  <div
                    key={st.label}
                    className="rounded-xl bg-[#050914]/80 border border-white/10 p-3.5"
                  >
                    <div className="font-display text-2xl font-bold text-[#00E5FF] tabular-nums">
                      {st.value}
                    </div>
                    <div className="text-[11px] text-[#8B9BB4] leading-snug mt-1">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
