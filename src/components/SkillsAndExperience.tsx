import { Briefcase, Cpu } from 'lucide-react';
import { UMER_EXPERIENCE, UMER_SKILL_CLUSTERS } from '../data/umerData';

export function SkillsAndExperience() {
  return (
    <>
      <section
        id="skills"
        className="py-24 md:py-32 border-b border-[#00E5FF]/12 bg-[#050914] relative z-10"
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10">
          <div className="pb-12 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#00E5FF] mb-3">
                03 · Technical Stack &amp; Engineering Matrix
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-[#EDF2FA]">
                Full-stack execution meets{' '}
                <span className="font-serif italic font-normal text-[#FFB020]">
                  applied AI.
                </span>
              </h2>
            </div>
            <p className="text-sm text-[#8B9BB4] max-w-md">
              Equally comfortable shipping Next.js/PostgreSQL storefronts, Dockerized AWS
              deployments, or Raspberry Pi computer vision pipelines.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {UMER_SKILL_CLUSTERS.map((cluster) => (
              <div key={cluster.code} className="cmd-panel rounded-2xl p-6 md:p-7">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-[#FFB020]">
                    MODULE {cluster.code}
                  </span>
                  <Cpu className="w-4 h-4 text-[#00E5FF]" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#EDF2FA]">{cluster.title}</h3>
                <p className="mt-2 text-xs md:text-sm text-[#8B9BB4]">{cluster.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cluster.tools.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded bg-[#050914] border border-white/10 text-[11px] font-mono text-[#EDF2FA]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="py-24 md:py-32 border-b border-[#00E5FF]/12 bg-[#0B1221]/60 relative z-10"
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10">
          <div className="pb-12 border-b border-white/10">
            <p className="font-mono text-xs uppercase tracking-wider text-[#FFB020] mb-3">
              04 · Career Timeline &amp; Leadership
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-[#EDF2FA]">
              PentabyteX, Upwork Top Rated &amp;{' '}
              <span className="font-serif italic font-normal text-[#00E5FF]">
                ACM MUET Chair.
              </span>
            </h2>
          </div>

          <div className="mt-10 space-y-5">
            {UMER_EXPERIENCE.map((exp) => (
              <div
                key={exp.id}
                className="cmd-panel rounded-2xl p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-4">
                  <span className="inline-block px-2.5 py-1 rounded bg-[#00E5FF]/12 border border-[#00E5FF]/30 text-[#00E5FF] text-[11px] font-mono">
                    {exp.badge}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#EDF2FA]">{exp.role}</h3>
                  <div className="mt-1 text-sm font-semibold text-[#FFB020]">
                    {exp.organization}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs font-mono text-[#8B9BB4]">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>
                      {exp.period} · {exp.location}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-sm text-[#EDF2FA] font-medium leading-relaxed">
                    {exp.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-xs md:text-sm text-[#8B9BB4]">
                        <span className="text-[#00E5FF] mt-0.5">▸</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
