import { ArrowLeft, ArrowRight, CheckCircle2, Expand } from 'lucide-react';
import { UmerFlagshipProject } from '../data/types';
import { UMER_FLAGSHIPS } from '../data/umerData';

interface CaseStudyPageProps {
  project: UmerFlagshipProject;
  onBackHome: (sectionId?: string) => void;
  onOpenProject: (slug: string) => void;
  onInspectImage: (src: string, caption: string) => void;
}

export function CaseStudyPage({
  project,
  onBackHome,
  onOpenProject,
  onInspectImage,
}: CaseStudyPageProps) {
  const idx = UMER_FLAGSHIPS.findIndex((p) => p.slug === project.slug);
  const nextProject = UMER_FLAGSHIPS[(idx + 1) % UMER_FLAGSHIPS.length];

  return (
    <article className="pt-24 pb-24 bg-[#050914] relative z-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <button
          type="button"
          onClick={() => onBackHome('systems')}
          className="inline-flex items-center gap-2 text-xs font-mono text-[#00E5FF] hover:text-white mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to AI &amp; Cloud Systems</span>
        </button>

        <header className="pb-12 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#8B9BB4]">
            <span className="font-bold" style={{ color: project.accent }}>
              SYSTEM {project.index}
            </span>
            <span>·</span>
            <span>{project.domain}</span>
            <span>·</span>
            <span>{project.context}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="mt-4 font-display text-4xl md:text-6xl font-bold text-[#EDF2FA]">
            {project.title}
          </h1>
          <p className="mt-4 font-serif italic text-2xl md:text-3xl text-[#8B9BB4]">
            {project.heroStatement}
          </p>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {project.results.map((r) => (
              <div key={r.label} className="cmd-panel rounded-2xl p-5">
                <div
                  className="font-display text-3xl font-bold tabular-nums"
                  style={{ color: project.accent }}
                >
                  {r.value}
                </div>
                <div className="text-xs font-bold text-[#EDF2FA] mt-1">{r.label}</div>
                {r.context && (
                  <div className="text-[11px] text-[#8B9BB4] mt-1 leading-snug">{r.context}</div>
                )}
              </div>
            ))}
          </div>
        </header>

        <section className="py-12 grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-white/10">
          <div className="cmd-panel rounded-2xl p-7">
            <div className="font-mono text-xs uppercase text-[#FFB020] mb-2">01 · Challenge</div>
            <p className="text-sm md:text-base text-[#8B9BB4] leading-relaxed">{project.problem}</p>
          </div>
          <div className="cmd-panel rounded-2xl p-7">
            <div className="font-mono text-xs uppercase text-[#00E5FF] mb-2">
              02 · System Architecture &amp; Execution
            </div>
            <p className="text-sm md:text-base text-[#EDF2FA] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </section>

        <section className="py-12 border-b border-white/10">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#EDF2FA] mb-6">
            Pipeline Stages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.architecture.map((node) => (
              <div
                key={node.stage}
                className="cmd-panel rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-[11px] text-[#00E5FF]">{node.stage}</div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#EDF2FA]">
                    {node.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#8B9BB4] leading-relaxed">{node.detail}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-[#FFB020]">
                  {node.badge}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-white/10">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#EDF2FA] mb-4">
              Key Technical Challenges
            </h2>
            <ul className="space-y-3">
              {project.challenges.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm text-[#8B9BB4]">
                  <CheckCircle2 className="w-4 h-4 text-[#00E5FF] mt-0.5 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold text-[#EDF2FA] mb-4">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg bg-[#0B1221] border border-white/10 text-xs font-mono text-[#EDF2FA]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {project.captures.length > 0 && (
          <section className="py-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#EDF2FA] mb-6">
              Captured Evidence &amp; Hardware Demos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.captures.map((cap) => (
                <figure key={cap.src} className="cmd-panel rounded-2xl overflow-hidden">
                  <div className="relative aspect-[16/10] bg-[#0B1221]">
                    <img
                      src={cap.src}
                      alt={cap.caption}
                      className="w-full h-full object-cover object-top"
                    />
                    <button
                      type="button"
                      onClick={() => onInspectImage(cap.src, cap.caption)}
                      className="absolute top-3 right-3 p-2 rounded-lg bg-[#050914]/85 border border-white/15 text-white hover:border-[#00E5FF] cursor-pointer"
                    >
                      <Expand className="w-4 h-4" />
                    </button>
                  </div>
                  <figcaption className="p-4 text-xs text-[#8B9BB4]">{cap.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
          <span className="font-mono text-xs text-[#8B9BB4]">NEXT SYSTEM</span>
          <button
            type="button"
            onClick={() => onOpenProject(nextProject.slug)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00E5FF] hover:bg-[#66f0ff] text-[#050914] text-sm font-bold transition-colors cursor-pointer"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
