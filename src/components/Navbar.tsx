import { useState } from 'react';
import { ArrowLeft, ChevronDown, Download, FileCode2 } from 'lucide-react';
import { UMER_PROFILE } from '../data/umerData';

interface NavbarProps {
  isCaseStudy: boolean;
  onNavigateHome: (sectionId?: string) => void;
}

export function Navbar({ isCaseStudy, onNavigateHome }: NavbarProps) {
  const [cvOpen, setCvOpen] = useState(false);

  const items = [
    { id: 'systems', label: 'AI & Cloud Systems' },
    { id: 'commercial', label: 'Commercial Web' },
    { id: 'skills', label: 'Architecture' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#050914]/82 backdrop-blur-xl border-b border-[#00E5FF]/15">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {isCaseStudy ? (
            <button
              type="button"
              onClick={() => onNavigateHome('systems')}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00E5FF] hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Command View</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="flex items-center gap-3 text-left cursor-pointer group"
            >
              <span className="w-8 h-8 rounded-lg bg-[#00E5FF]/12 border border-[#00E5FF]/45 text-[#00E5FF] font-mono font-bold text-xs flex items-center justify-center group-hover:bg-[#00E5FF] group-hover:text-[#050914] transition-colors">
                US
              </span>
              <div>
                <div className="font-display font-bold text-sm text-[#EDF2FA] tracking-tight">
                  Umer Shaikh
                </div>
                <div className="font-mono text-[10px] text-[#8B9BB4]">
                  WEB · AI · CLOUD SYSTEMS
                </div>
              </div>
            </button>
          )}
        </div>

        <nav className="hidden lg:flex items-center gap-7">
          {items.map((it) => (
            <button
              key={it.id}
              type="button"
              onClick={() => onNavigateHome(it.id)}
              className="text-xs font-mono uppercase tracking-wider text-[#8B9BB4] hover:text-[#00E5FF] transition-colors cursor-pointer"
            >
              {it.label}
            </button>
          ))}
        </nav>

        <div className="relative flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setCvOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B1221] border border-[#00E5FF]/25 hover:border-[#00E5FF] text-xs font-mono text-[#EDF2FA] transition-colors cursor-pointer"
          >
            <FileCode2 className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>Download CVs</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#8B9BB4]" />
          </button>

          {cvOpen && (
            <div
              onMouseLeave={() => setCvOpen(false)}
              className="absolute right-0 top-12 w-64 rounded-xl bg-[#0B1221] border border-[#00E5FF]/25 shadow-2xl p-2 z-50"
            >
              <a
                href={UMER_PROFILE.docs.webAndAiCv}
                download
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-[#101A30] text-xs text-[#EDF2FA]"
              >
                <Download className="w-4 h-4 text-[#00E5FF]" />
                <div>
                  <div className="font-semibold">Web &amp; AI Developer CV</div>
                  <div className="text-[11px] text-[#8B9BB4]">DOCX · YOLO, BiPOP, AWS, React</div>
                </div>
              </a>
              <a
                href={UMER_PROFILE.docs.webDevCv}
                download
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-[#101A30] text-xs text-[#EDF2FA]"
              >
                <Download className="w-4 h-4 text-[#FFB020]" />
                <div>
                  <div className="font-semibold">Web Developer CV</div>
                  <div className="text-[11px] text-[#8B9BB4]">DOCX · Next.js, MERN, WordPress</div>
                </div>
              </a>
            </div>
          )}

          <button
            type="button"
            onClick={() => onNavigateHome('contact')}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#00E5FF] hover:bg-[#5ceeff] text-[#050914] text-xs font-bold transition-colors cursor-pointer"
          >
            Start Project
          </button>
        </div>
      </div>
    </header>
  );
}
