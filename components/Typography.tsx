"use client";

const typefaces = [
  {
    id: "barlow-bold",
    family: "Barlow",
    weight: "700 Bold",
    cssClass: "font-barlow font-bold",
    displayText: "The future ships",
    size: "text-7xl md:text-8xl",
    role: "Campaign Headlines",
    usage: "OOH, poster, large-format print. Uppercase only. No italic.",
    accent: "#F5F5F3",
  },
  {
    id: "barlow-light",
    family: "Barlow",
    weight: "300 Light",
    cssClass: "font-barlow font-light",
    displayText: "Now.",
    size: "text-8xl md:text-9xl",
    role: "Hero Display",
    usage: "Cinematic scale. Full-page hero moments. Pairs with Instrument Serif.",
    accent: "#F5F5F3",
  },
  {
    id: "instrument-italic",
    family: "Instrument Serif",
    weight: "400 Italic",
    cssClass: "font-instrument italic",
    displayText: "What changes next?",
    size: "text-5xl md:text-7xl",
    role: "Taglines & Editorial",
    usage: "The emotional register. Taglines, pull quotes, the 'change' moment. Never body copy.",
    accent: "#D4A853",
  },
  {
    id: "inter-body",
    family: "Inter",
    weight: "400 Regular",
    cssClass: "font-inter",
    displayText: "Clarity at scale.",
    size: "text-3xl md:text-4xl",
    role: "Body & Captions",
    usage: "All body copy, captions, UI labels, supporting text. 400 and 700 only.",
    accent: "#1ABCAA",
  },
];

const typescale = [
  { label: "Display / 96px", size: "96px", weight: "300", family: "font-barlow font-light" },
  { label: "Headline / 72px", size: "72px", weight: "700", family: "font-barlow font-bold" },
  { label: "Title / 48px", size: "48px", weight: "500", family: "font-barlow font-medium" },
  { label: "Body Large / 18px", size: "18px", weight: "400", family: "font-inter" },
  { label: "Body / 14px", size: "14px", weight: "400", family: "font-inter" },
  { label: "Caption / 11px", size: "11px", weight: "400", family: "font-inter" },
  { label: "Label / 10px", size: "10px", weight: "400", family: "font-inter tracking-[0.24em] uppercase" },
];

export default function Typography() {
  return (
    <section id="typography" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="section-label">03 — Typography</span>
          <h2 className="font-barlow font-bold text-4xl text-soft-white mt-4 tracking-tight">
            Type System
          </h2>
          <p className="font-inter text-soft-white/40 text-sm mt-3 max-w-xl leading-relaxed">
            Three typefaces. Distinct roles. Never mix weights outside their designated tier.
          </p>
        </div>

        {/* Typeface showcases */}
        <div className="space-y-0">
          {typefaces.map((tf, i) => (
            <div
              key={tf.id}
              className="py-16 border-t border-white/[0.06] grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8 items-end"
            >
              <div>
                <span
                  className={`${tf.cssClass} ${tf.size} leading-none tracking-tight block`}
                  style={{ color: tf.accent }}
                >
                  {tf.displayText}
                </span>
              </div>
              <div className="space-y-2">
                <p className="font-inter text-xs text-soft-white/25 tracking-[0.14em] uppercase">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="font-barlow font-medium text-soft-white text-lg">{tf.family}</p>
                <p className="font-inter text-xs text-soft-white/40">{tf.weight}</p>
                <div
                  className="w-8 h-px mt-3 mb-3"
                  style={{ backgroundColor: tf.accent, opacity: 0.5 }}
                />
                <p className="font-inter text-[11px] text-teal uppercase tracking-[0.18em]">
                  {tf.role}
                </p>
                <p className="font-inter text-[11px] text-soft-white/35 leading-relaxed mt-1">
                  {tf.usage}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Type scale */}
        <div className="mt-16 border-t border-white/[0.06] pt-12">
          <span className="sub-label">Type Scale</span>
          <div className="mt-8 space-y-4">
            {typescale.map((ts) => (
              <div
                key={ts.label}
                className="flex items-baseline gap-6 border-b border-white/[0.04] pb-4"
              >
                <span
                  className={`${ts.family} text-soft-white/90 flex-1`}
                  style={{ fontSize: ts.size }}
                >
                  DAIS
                </span>
                <div className="text-right shrink-0">
                  <p className="font-inter text-[10px] text-soft-white/30">{ts.label}</p>
                  <p className="font-inter text-[10px] text-soft-white/20">{ts.size} / {ts.weight}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
