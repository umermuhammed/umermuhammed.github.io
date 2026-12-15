import { ArrowUpRight } from 'lucide-react';
import { UMER_FLAGSHIPS } from '../data/umerData';
import { FlagshipVisualStage } from './FlagshipVisualStage';

interface FlagshipSystemsSectionProps {
  onOpenProject: (slug: string) => void;
  onInspectImage: (src: string, caption: string) => void;
}

export function FlagshipSystemsSection({
  onOpenProject,
  onInspectImage,
}: FlagshipSystemsSectionProps) {
  return (
    <section
      id="systems"
      className="py-24 md:py-32 border-b border-[#00E5FF]/12 bg-[#050914] relative z-10"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="pb-12 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#00E5FF] mb-3">
              01 · Flagship AI, 3D CAD &amp; Cloud Systems
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-[#EDF2FA] leading-tight">
              Edge vision, generative 3D &amp;{' '}
              <span className="font-serif italic font-normal text-[#FFB020]">
                elastic cloud scale.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#8B9BB4] max-w-md">
            End-to-end engineering from Raspberry Pi 4 YOLO inference and Blender GLB pipelines to
            148-model biomedical ML and Multi-AZ AWS deployments.
          </p>
        </div>

        <div className="divide-y divide-white/10">
          {UMER_FLAGSHIPS.map((project, idx) => {
            const visualFirst = idx % 2 === 1;
            return (
              <article key={project.slug} className="py-14 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  <div
                    className={`lg:col-span-5 flex flex-col justify-between ${
                      visualFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#8B9BB4]">
                        <span className="font-bold" style={{ color: project.accent }}>
                          {project.index}
                        </span>
                        <span>/</span>
                        <span className="text-[#EDF2FA]">{project.domain}</span>
                        <span>·</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="mt-4 font-display text-3xl md:text-4xl font-bold text-[#EDF2FA]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 font-serif italic text-xl text-[#8B9BB4] leading-snug">
                        {project.subtitle}
                      </p>
                      <p className="mt-5 text-sm md:text-base text-[#8B9BB4] leading-relaxed">
                        {project.summary}
                      </p>

                      <div className="mt-7 grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                        {project.results.slice(0, 2).map((res) => (
                          <div
                            key={res.label}
                            className="rounded-xl bg-[#0B1221] border border-white/10 p-3.5"
                          >
                            <div
                              className="font-display text-2xl font-bold tabular-nums"
                              style={{ color: project.accent }}
                            >
                              {res.value}
                            </div>
                            <div className="text-xs font-medium text-[#EDF2FA] mt-0.5">
                              {res.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 7).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-[#101A30] border border-white/8 text-[11px] font-mono text-[#EDF2FA]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project.slug)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00E5FF] hover:bg-[#66f0ff] text-[#050914] text-xs font-bold transition-colors cursor-pointer"
                      >
                        <span>Inspect Architecture</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <span className="text-[11px] font-mono text-[#8B9BB4]">{project.role}</span>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 ${
                      visualFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <FlagshipVisualStage
                      project={project}
                      onInspectImage={onInspectImage}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
