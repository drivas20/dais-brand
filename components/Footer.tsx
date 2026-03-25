"use client";

export default function Footer() {
  return (
    <footer
      className="border-t border-white/[0.06] py-16 px-6"
      style={{ backgroundColor: "#111111" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
        <span className="font-barlow font-bold text-2xl tracking-[0.08em] uppercase text-soft-white">
          DAIS
        </span>

        <div className="flex items-center gap-3">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-teal/30" />
          <div className="w-1 h-1 rounded-full bg-teal/50" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-teal/30" />
        </div>

        <p className="font-inter text-[11px] text-soft-white/20 text-center tracking-[0.06em] leading-relaxed max-w-md">
          Branding concept by David Rivas &middot; Internal use only &middot; Conceptual — subject to change
        </p>

        <div className="flex items-center gap-6 mt-2">
          {["Logo", "Typography", "Colors", "Gradients", "Art Direction", "Digital"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(" ", "-")}`}
              className="font-inter text-[10px] text-soft-white/20 hover:text-soft-white/50 tracking-[0.12em] uppercase transition-colors"
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
