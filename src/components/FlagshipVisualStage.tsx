import { useState } from 'react';
import { Activity, Cpu, Expand, Layers, Server, Volume2 } from 'lucide-react';
import { UmerFlagshipProject } from '../data/types';

interface FlagshipVisualStageProps {
  project: UmerFlagshipProject;
  onInspectImage: (src: string, caption: string) => void;
}

export function FlagshipVisualStage({ project, onInspectImage }: FlagshipVisualStageProps) {
  const [captureIdx, setCaptureIdx] = useState(0);
  // Interactive traffic sign threshold simulator
  const [confThreshold, setConfThreshold] = useState(0.4);
  // Interactive AWS AutoScaleMart load simulator (RPS)
  const [rpsLoad, setRpsLoad] = useState(1200);

  const activeCapture = project.captures[captureIdx] ?? null;

  // Compute simulated AWS AutoScaleMart telemetry
  const activeInstances = Math.min(12, Math.max(2, Math.ceil(rpsLoad / 850)));
  const cacheHit = Math.max(82, Math.min(97, Math.round(96 - rpsLoad / 2400)));
  const p95Latency = Math.round(28 + (rpsLoad / activeInstances) * 0.035);

  if (project.visualKind === 'autoscalemart-aws') {
    return (
      <div className="cmd-panel rounded-2xl overflow-hidden">
        <div className="px-4 py-3 bg-[#050914] border-b border-[#00E5FF]/15 flex items-center justify-between text-[11px] font-mono">
          <div className="flex items-center gap-2 text-[#38BDF8]">
            <Server className="w-3.5 h-3.5" />
            <span>LIVE AWS AUTO-SCALING TOPOLOGY SIMULATOR</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
            RDS Multi-AZ Healthy
          </span>
        </div>

        <div className="p-6 space-y-6 bg-gradient-to-br from-[#0B1221] to-[#050914]">
          {/* Traffic Slider */}
          <div className="rounded-xl bg-[#050914]/90 border border-white/10 p-4">
            <div className="flex items-center justify-between text-xs font-mono mb-2">
              <span className="text-[#8B9BB4]">SIMULATED STOREFRONT TRAFFIC</span>
              <span className="text-[#00E5FF] font-bold tabular-nums">{rpsLoad} req/sec</span>
            </div>
            <input
              type="range"
              min={300}
              max={9500}
              step={100}
              value={rpsLoad}
              onChange={(e) => setRpsLoad(Number(e.target.value))}
              className="w-full accent-[#00E5FF] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#8B9BB4] mt-1">
              <span>Baseline (300 RPS)</span>
              <span>Flash Sale Peak (9,500 RPS)</span>
            </div>
          </div>

          {/* 4 Topology Cards */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-[#101A30] border border-[#00E5FF]/20 p-4">
              <div className="text-[10px] font-mono text-[#8B9BB4]">CLOUDFRONT + S3 EDGE</div>
              <div className="font-display text-2xl font-bold text-[#00E5FF] mt-1 tabular-nums">
                {cacheHit}% Hit
              </div>
              <div className="text-[11px] text-[#8B9BB4] mt-1">Static assets offloaded</div>
            </div>

            <div className="rounded-xl bg-[#101A30] border border-[#FFB020]/25 p-4">
              <div className="text-[10px] font-mono text-[#8B9BB4]">ELASTIC BEANSTALK</div>
              <div className="font-display text-2xl font-bold text-[#FFB020] mt-1 tabular-nums">
                {activeInstances} EC2 Nodes
              </div>
              <div className="text-[11px] text-[#8B9BB4] mt-1">Docker containers active</div>
            </div>

            <div className="rounded-xl bg-[#101A30] border border-white/10 p-4">
              <div className="text-[10px] font-mono text-[#8B9BB4]">CLOUDWATCH P95</div>
              <div className="font-display text-2xl font-bold text-emerald-400 mt-1 tabular-nums">
                {p95Latency} ms
              </div>
              <div className="text-[11px] text-[#8B9BB4] mt-1">Checkout API response</div>
            </div>

            <div className="rounded-xl bg-[#101A30] border border-white/10 p-4">
              <div className="text-[10px] font-mono text-[#8B9BB4]">CODEPIPELINE CI/CD</div>
              <div className="font-display text-2xl font-bold text-[#EDF2FA] mt-1">
                Green
              </div>
              <div className="text-[11px] text-[#8B9BB4] mt-1">Rolling multi-AZ deploy</div>
            </div>
          </div>

          {/* Architecture Flow Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10 text-[11px] font-mono text-[#8B9BB4]">
            <span>CloudFront CDN</span>
            <span className="text-[#00E5FF]">→</span>
            <span>Elastic Beanstalk ({activeInstances}x)</span>
            <span className="text-[#00E5FF]">→</span>
            <span>RDS Multi-AZ</span>
            <span className="text-[#00E5FF]">→</span>
            <span>CloudWatch</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cmd-panel rounded-2xl overflow-hidden">
      {/* Top Bar */}
      <div className="px-4 py-3 bg-[#050914] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: project.accent }}
          />
          <span className="text-[#EDF2FA] uppercase">{project.domain}</span>
          <span className="text-white/30">·</span>
          <span className="text-[#8B9BB4]">{project.status}</span>
        </div>

        {project.visualKind === 'traffic-yolo' && (
          <div className="flex items-center gap-2 text-[#00E5FF]">
            <Volume2 className="w-3.5 h-3.5" />
            <span>Conf ≥ {confThreshold.toFixed(2)}</span>
            <input
              type="range"
              min={0.25}
              max={0.9}
              step={0.05}
              value={confThreshold}
              onChange={(e) => setConfThreshold(Number(e.target.value))}
              className="w-20 accent-[#00E5FF] cursor-pointer"
              aria-label="YOLO confidence threshold preview"
            />
          </div>
        )}

        {project.visualKind === 'archigen-cad' && (
          <div className="flex items-center gap-1">
            {[
              { label: '2D CAD', idx: 0 },
              { label: '3D Dollhouse', idx: 1 },
              { label: 'Walkthrough', idx: 2 },
            ].map((tab) => (
              <button
                key={tab.label}
                type="button"
                onClick={() => setCaptureIdx(Math.min(tab.idx, project.captures.length - 1))}
                className={`px-2 py-0.5 rounded text-[10px] cursor-pointer transition-colors ${
                  captureIdx === tab.idx
                    ? 'bg-[#FFB020] text-[#050914] font-bold'
                    : 'bg-white/10 text-white/75 hover:bg-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        {project.visualKind === 'bipop-ml' && (
          <div className="flex items-center gap-1.5 text-[#A78BFA]">
            <Activity className="w-3.5 h-3.5" />
            <span>148+ XGBoost · SciPy DE</span>
          </div>
        )}
      </div>

      {/* Main Visual */}
      {activeCapture && (
        <div className="relative bg-[#050914] group">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={activeCapture.src}
              alt={activeCapture.caption}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <button
            type="button"
            onClick={() => onInspectImage(activeCapture.src, activeCapture.caption)}
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#050914]/88 border border-white/15 text-[#EDF2FA] text-[11px] font-mono hover:border-[#00E5FF] hover:text-[#00E5FF] cursor-pointer"
          >
            <Expand className="w-3.5 h-3.5" />
            <span>Inspect</span>
          </button>

          {project.visualKind === 'traffic-yolo' && (
            <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-[#050914]/85 border border-[#00E5FF]/35 text-[10px] font-mono text-[#00E5FF]">
              {confThreshold <= 0.45
                ? 'Active detections: No Right Turn (0.91), Speed 30 (0.89), Yellow (0.46)'
                : confThreshold <= 0.85
                ? 'High-confidence filter: No Right Turn (0.91), Speed 30 (0.89)'
                : 'Strict filter: No Right Turn (0.91) · Audio Alert Triggered'}
            </div>
          )}
        </div>
      )}

      {/* Caption & Thumbs */}
      <div className="p-4 bg-[#0B1221] border-t border-white/10">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs text-[#8B9BB4] leading-relaxed">{activeCapture?.caption}</p>
          <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-[#00E5FF]">
            {activeCapture?.kind === 'hardware' ? (
              <Cpu className="w-3 h-3" />
            ) : (
              <Layers className="w-3 h-3" />
            )}
            {activeCapture?.kind}
          </span>
        </div>

        {project.captures.length > 1 && (
          <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
            {project.captures.map((cap, i) => (
              <button
                key={cap.src}
                type="button"
                onClick={() => setCaptureIdx(i)}
                className={`shrink-0 w-16 h-11 rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
                  i === captureIdx
                    ? 'border-[#00E5FF] scale-105'
                    : 'border-white/10 opacity-55 hover:opacity-100'
                }`}
              >
                <img src={cap.src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
