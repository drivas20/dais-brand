"use client";

import Image from "next/image";

const logoVariants = [
  {
    id: "dark-canvas",
    label: "Dark Canvas",
    bg: "#0D0D0D",
    border: "border border-white/10",
    file: "/images/Logo white.svg",
    note: "Primary usage — dark environments",
  },
  {
    id: "teal-wordmark",
    label: "Teal Wordmark",
    bg: "#0D0D0D",
    border: "border border-white/10",
    file: "/images/Logo Teal.svg",
    note: "High-emphasis brand moments",
  },
  {
    id: "light-canvas",
    label: "Light Canvas",
    bg: "#F5F5F3",
    border: "border border-black/5",
    file: "/images/Logo Black.svg",
    note: "Light background applications",
  },
  {
    id: "gradient",
    label: "Gradient",
    bg: "#0D0D0D",
    border: "border border-white/10",
    file: "/images/Logo Teal Gradient.svg",
    note: "Gradient / promotional use",
  },
];

const productTags = [
  { label: "MAX", color: "#5DCFBE", bg: "rgba(26,188,170,0.12)", border: "rgba(26,188,170,0.3)" },
  { label: "PRM", color: "#C9C0DF", bg: "rgba(107,91,140,0.15)", border: "rgba(107,91,140,0.35)" },
  { label: "ENTERPRISE", color: "#D4A853", bg: "rgba(212,168,83,0.1)", border: "rgba(212,168,83,0.3)" },
];

export default function LogoSystem() {
  return (
    <section id="logo" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="section-label">02 — Logo System</span>
          <h2 className="font-barlow font-bold text-4xl text-soft-white mt-4 tracking-tight">
            Logo Variants
          </h2>
          <p className="font-inter text-soft-white/40 text-sm mt-3 max-w-xl leading-relaxed">
            Four canonical logo configurations. Use only these variants. Never recolor, distort, or add drop shadows.
          </p>
        </div>

        {/* Disclaimer banner */}
        <div
          className="mb-8"
          style={{
            borderLeft: "3px solid #1ABCAA",
            background: "#161616",
            padding: "12px 16px",
          }}
        >
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: "1.6" }}>
            <span style={{ fontWeight: 700, color: "#ffffff" }}>Placeholder logo.</span>{" "}
            The logo shown is a placeholder only. It is not the official Dais logo, not part of the rebrand concept, and does not represent the final Dais brand identity.
          </p>
        </div>

        {/* Logo variant grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {logoVariants.map((v) => (
            <div key={v.id} className="flex flex-col gap-3">
              <div
                className={`h-40 flex items-center justify-center rounded-sm ${v.border} relative overflow-hidden`}
                style={{ backgroundColor: v.bg }}
              >
                <div className="relative w-40 h-14">
                  <Image
                    src={v.file}
                    alt={`Dais logo — ${v.label}`}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <div>
                <p className="font-inter text-xs text-soft-white/80 tracking-wide">{v.label}</p>
                <p className="font-inter text-[11px] text-soft-white/30 mt-0.5">{v.note}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Product tier tags */}
        <div className="border-t border-white/[0.06] pt-12">
          <span className="sub-label">Product Tier Tags</span>
          <p className="font-inter text-[11px] text-soft-white/30 mt-2 mb-8">
            Appended to the wordmark to denote tier. Never used independently as brand marks.
          </p>
          <div className="flex flex-wrap gap-8 items-start">
            {productTags.map((tag) => (
              <div key={tag.label} className="flex flex-col gap-3">
                <div className="flex items-center gap-4">
                  <span
                    className="font-barlow font-bold tracking-[0.12em] uppercase text-soft-white"
                    style={{ fontSize: 36 }}
                  >
                    DAIS
                  </span>
                  <span
                    className="font-inter text-[10px] font-bold tracking-[0.2em] px-2.5 py-1 rounded-sm border"
                    style={{
                      color: tag.color,
                      backgroundColor: tag.bg,
                      borderColor: tag.border,
                    }}
                  >
                    {tag.label}
                  </span>
                </div>
                <span className="font-inter text-[10px] text-soft-white/30 tracking-widest uppercase">
                  {tag.label} Tier
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
