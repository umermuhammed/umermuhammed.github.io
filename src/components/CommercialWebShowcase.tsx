import { useState } from 'react';
import { ExternalLink, Expand, Flame, MapPin, ShoppingBag } from 'lucide-react';
import { UMER_COMMERCIAL_BUILDS } from '../data/umerData';

interface CommercialWebShowcaseProps {
  onInspectImage: (src: string, caption: string) => void;
}

const TACO_MENU = {
  Tacos: [
    { name: 'Street Birria Tacos', price: '$11.99', tag: 'Popular' },
    { name: 'Carne Asada Trio', price: '$12.49', tag: 'Charcoal Grill' },
  ],
  Fajitas: [
    { name: 'Sizzling Steak & Shrimp Fajitas', price: '$16.99', tag: 'House Spec' },
    { name: 'Tex-Mex Chicken Fajita Bowl', price: '$13.99', tag: 'Gluten-Free' },
  ],
  Combos: [
    { name: 'Fiesta Burrito + Chips & Queso', price: '$14.49', tag: 'Pickup Ready' },
    { name: '3-Enchilada Grande Platter', price: '$15.29', tag: 'Dine-In / Delivery' },
  ],
};

export function CommercialWebShowcase({ onInspectImage }: CommercialWebShowcaseProps) {
  const [viewMode, setViewMode] = useState<Record<string, 'hero' | 'mid'>>({});
  const [tacoTab, setTacoTab] = useState<'Tacos' | 'Fajitas' | 'Combos'>('Tacos');

  return (
    <section
      id="commercial"
      className="py-24 md:py-32 border-b border-[#00E5FF]/12 bg-[#0B1221]/75 relative z-10"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        <div className="pb-12 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#FFB020] mb-3">
              02 · Commercial Web Engineering (PentabyteX &amp; Client Launches)
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-[#EDF2FA]">
              Production business websites{' '}
              <span className="font-serif italic font-normal text-[#00E5FF]">
                built to convert.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#8B9BB4] max-w-md">
            Responsive automotive, culinary, and B2B software sites shipped across React, Next.js,
            Node/Express, PostgreSQL/MongoDB, Firebase, and WordPress.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {UMER_COMMERCIAL_BUILDS.map((site) => {
            const activeSide = viewMode[site.id] ?? 'hero';
            const activeSrc =
              activeSide === 'mid' && site.midImage ? site.midImage : site.heroImage;

            return (
              <article
                key={site.id}
                className="cmd-panel rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Browser Frame Header */}
                  <div className="px-4 py-2.5 bg-[#050914] border-b border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="flex gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      </span>
                      <span className="ml-2 px-2.5 py-0.5 rounded bg-white/5 text-[11px] font-mono text-[#00E5FF]">
                        {site.domainUrl}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {site.midImage && (
                        <div className="flex rounded-md overflow-hidden border border-white/10 text-[10px] font-mono">
                          <button
                            type="button"
                            onClick={() =>
                              setViewMode((prev) => ({ ...prev, [site.id]: 'hero' }))
                            }
                            className={`px-2 py-0.5 cursor-pointer ${
                              activeSide === 'hero'
                                ? 'bg-[#00E5FF] text-[#050914] font-bold'
                                : 'text-[#8B9BB4]'
                            }`}
                          >
                            Hero
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setViewMode((prev) => ({ ...prev, [site.id]: 'mid' }))
                            }
                            className={`px-2 py-0.5 cursor-pointer ${
                              activeSide === 'mid'
                                ? 'bg-[#00E5FF] text-[#050914] font-bold'
                                : 'text-[#8B9BB4]'
                            }`}
                          >
                            Sections
                          </button>
                        </div>
                      )}
                      {site.liveUrl && (
                        <a
                          href={site.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-mono text-[#8B9BB4] hover:text-[#00E5FF] inline-flex items-center gap-1"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Visual or Interactive Storefront Mockup */}
                  {activeSrc ? (
                    <div className="relative aspect-[16/9.5] bg-[#050914] group overflow-hidden">
                      <img
                        src={activeSrc}
                        alt={site.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onInspectImage(activeSrc, `${site.title} (${site.domainUrl})`)
                        }
                        className="absolute top-3 right-3 p-2 rounded-lg bg-[#050914]/85 border border-white/15 text-white hover:border-[#00E5FF] hover:text-[#00E5FF] cursor-pointer"
                        aria-label={`Inspect ${site.title}`}
                      >
                        <Expand className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    /* Interactive Taco & Grill React/Firestore UI Preview */
                    <div className="aspect-[16/9.5] bg-gradient-to-br from-[#1F1209] via-[#170E08] to-[#0A0806] p-5 flex flex-col justify-between border-b border-white/10">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Flame className="w-5 h-5 text-[#FFB020]" />
                          <span className="font-display font-bold text-base text-white">
                            Taco &amp; Grill · Authentic Mexican &amp; Tex-Mex
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
                          <MapPin className="w-3 h-3" /> Open · Pickup &amp; Delivery
                        </span>
                      </div>

                      <div>
                        <div className="flex gap-2 mb-3">
                          {(['Tacos', 'Fajitas', 'Combos'] as const).map((tab) => (
                            <button
                              key={tab}
                              type="button"
                              onClick={() => setTacoTab(tab)}
                              className={`px-3 py-1 rounded-full text-xs font-mono cursor-pointer transition-colors ${
                                tacoTab === tab
                                  ? 'bg-[#FFB020] text-[#050914] font-bold'
                                  : 'bg-white/10 text-white/75 hover:bg-white/20'
                              }`}
                            >
                              {tab}
                            </button>
                          ))}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {TACO_MENU[tacoTab].map((dish) => (
                            <div
                              key={dish.name}
                              className="rounded-xl bg-black/45 border border-white/12 p-3.5 flex items-center justify-between"
                            >
                              <div>
                                <div className="text-xs font-semibold text-white">{dish.name}</div>
                                <div className="text-[10px] font-mono text-[#FFB020] mt-0.5">
                                  {dish.tag}
                                </div>
                              </div>
                              <span className="font-mono text-sm font-bold text-[#00E5FF]">
                                {dish.price}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-mono text-white/65">
                        <span>Firestore Live Menu · Google Maps API</span>
                        <span className="inline-flex items-center gap-1 text-[#FFB020]">
                          <ShoppingBag className="w-3.5 h-3.5" /> Interactive UI Preview
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#FFB020]">
                      <span>{site.category}</span>
                      <span className="text-[#8B9BB4]">{site.year}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#EDF2FA]">
                      {site.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#8B9BB4] leading-relaxed">{site.summary}</p>
                    <ul className="mt-3 space-y-1.5">
                      {site.highlights.map((h) => (
                        <li key={h} className="text-xs text-[#EDF2FA]/85 flex items-start gap-2">
                          <span className="text-[#00E5FF]">▸</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 flex flex-wrap gap-1.5">
                  {site.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-[#050914] border border-white/10 text-[10px] font-mono text-[#8B9BB4]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
