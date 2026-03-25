"use client";

const gradients = [
  {
    name: "Teal Rise",
    cssClass: "gradient-teal-rise",
    type: "Dual · Dark",
    stops: ["#0D6B6B", "#1ABCAA"],
    use: "Hero backgrounds, product launch moments",
  },
  {
    name: "Cyan Mist",
    cssClass: "gradient-cyan-mist",
    type: "Dual · Light",
    stops: ["#00C8D4", "#A8EDE5"],
    use: "Light-mode accents, awareness campaigns",
  },
  {
    name: "Coral Rhapsody",
    cssClass: "gradient-coral-rhapsody",
    type: "Dual · Warm",
    stops: ["#E8442A", "#7B5B8C"],
    use: "High-energy moments, event promotions",
  },
  {
    name: "Teal Slate",
    cssClass: "gradient-teal-slate",
    type: "Dual · Dark",
    stops: ["#1ABCAA", "#5B6B9C"],
    use: "Multi-product stories, transition slides",
  },
  {
    name: "Sunset",
    cssClass: "gradient-sunset",
    type: "Dual · Warm",
    stops: ["#E8442A", "#E8A853"],
    use: "Gold tier, enterprise announcements",
  },
];

export default function Gradients() {
  return (
    <section id="gradients" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="section-label">05 — Gradients</span>
          <h2 className="font-barlow font-bold text-4xl text-soft-white mt-4 tracking-tight">
            Named Gradients
          </h2>
          <p className="font-inter text-soft-white/40 text-sm mt-3 max-w-xl leading-relaxed">
            Five canonical gradients. Use only by name. Do not invent or interpolate new gradients.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gradients.map((g, i) => (
            <div key={g.name} className="flex flex-col gap-3">
              {/* Full-bleed swatch */}
              <div className={`${g.cssClass} h-64 rounded-sm relative overflow-hidden`}>
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <p className="font-barlow font-bold text-white text-xl tracking-tight drop-shadow-lg">
                    {g.name}
                  </p>
                  <p className="font-inter text-white/50 text-[10px] tracking-[0.16em] uppercase mt-1">
                    {g.type}
                  </p>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="font-inter text-[10px] text-white/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* Stop dots */}
              <div className="flex gap-2 items-center">
                {g.stops.map((hex, si) => (
                  <div key={hex} className="flex items-center gap-1.5">
                    <div
                      className="w-3 h-3 rounded-full border border-white/10 flex-shrink-0"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="font-inter text-[10px] text-soft-white/35 font-mono">
                      {hex}
                    </span>
                    {si < g.stops.length - 1 && (
                      <span className="text-soft-white/15 text-[10px]">→</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Use case */}
              <p className="font-inter text-[11px] text-soft-white/30 leading-snug">
                {g.use}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
