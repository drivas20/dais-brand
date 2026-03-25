"use client";

// ─── Primary (3) ────────────────────────────────────────────────────────────
const primaryColors = [
  { name: "Off Black", hex: "#0D0D0D", role: "Primary canvas" },
  { name: "Soft White", hex: "#F5F5F3", role: "Primary type on dark" },
  { name: "Teal", hex: "#1ABCAA", role: "Primary brand color, actions" },
];

// ─── Secondary (4) ──────────────────────────────────────────────────────────
const secondaryColors = [
  { name: "Rhapsody", hex: "#6B5B8C", role: "Campaigns, tier accent" },
  { name: "Tech Gold", hex: "#D4A853", role: "Enterprise, italic emphasis" },
  { name: "Coral", hex: "#E8642A", role: "Alerts, energy, contrast" },
  { name: "Pure Sand", hex: "#ECDFD7", role: "Warm neutral, editorial" },
];

// ─── Shades (5 per color) ───────────────────────────────────────────────────
const shades = [
  {
    name: "Off Black",
    base: "#0D0D0D",
    stops: ["#050505", "#0D0D0D", "#1A1A1A", "#2D2D2D", "#424242"],
  },
  {
    name: "Soft White",
    base: "#F5F5F3",
    stops: ["#929290", "#ADADAB", "#C8C8C6", "#E2E2E0", "#F5F5F3"],
  },
  {
    name: "Teal",
    base: "#1ABCAA",
    stops: ["#031A17", "#083D37", "#1ABCAA", "#7DD9CE", "#B8EDE8"],
  },
  {
    name: "Rhapsody",
    base: "#6B5B8C",
    stops: ["#2E2340", "#4A3D66", "#6B5B8C", "#C9C0DF", "#EDE9F5"],
  },
  {
    name: "Tech Gold",
    base: "#D4A853",
    stops: ["#3D2A04", "#7A550A", "#D4A853", "#E8C98A", "#F5E7C4"],
  },
  {
    name: "Coral",
    base: "#E8642A",
    stops: ["#3A1005", "#80320F", "#E8642A", "#F0A070", "#F8D0B4"],
  },
  {
    name: "Pure Sand",
    base: "#ECDFD7",
    stops: ["#2A1A10", "#6E4A34", "#B89078", "#ECDFD7", "#F8F2EE"],
  },
];

interface SwatchProps {
  hex: string;
  name: string;
  role?: string;
  large?: boolean;
}

function Swatch({ hex, name, role, large }: SwatchProps) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className={`rounded-sm ${large ? "h-32" : "h-20"} w-full`}
        style={{ backgroundColor: hex }}
      />
      <div>
        <p className="font-inter text-xs text-soft-white/80">{name}</p>
        <p className="font-inter text-[11px] text-soft-white/35 font-mono mt-0.5">
          {hex}
        </p>
        {role && (
          <p className="font-inter text-[10px] text-soft-white/25 mt-1 leading-snug">
            {role}
          </p>
        )}
      </div>
    </div>
  );
}

export default function Colors() {
  return (
    <section id="colors" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="section-label">04 — Colors</span>
          <h2 className="font-barlow font-bold text-4xl text-soft-white mt-4 tracking-tight">
            Color System
          </h2>
        </div>

        {/* Primary Colors */}
        <div className="mb-16">
          <span className="sub-label">Primary Colors</span>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {primaryColors.map((c) => (
              <Swatch key={c.hex} hex={c.hex} name={c.name} role={c.role} large />
            ))}
          </div>
        </div>

        {/* Secondary Colors */}
        <div className="mb-16 border-t border-white/[0.06] pt-12">
          <span className="sub-label">Secondary Colors</span>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {secondaryColors.map((c) => (
              <Swatch key={c.hex} hex={c.hex} name={c.name} role={c.role} large />
            ))}
          </div>
        </div>

        {/* Shades */}
        <div className="border-t border-white/[0.06] pt-12">
          <span className="sub-label">Shades</span>
          <p className="font-inter text-[11px] text-soft-white/25 mt-2 mb-10">
            Five-stop ramp for each brand color, darkest to lightest.
          </p>
          <div className="flex flex-col gap-6">
            {shades.map((row) => (
              <div key={row.name} className="flex items-center gap-4">
                <p
                  className="font-inter text-[10px] text-soft-white/30 tracking-[0.12em] uppercase w-20 flex-shrink-0"
                >
                  {row.name}
                </p>
                <div className="flex-1 grid grid-cols-5 gap-2">
                  {row.stops.map((hex) => (
                    <div key={hex} className="flex flex-col gap-1">
                      <div
                        className="h-10 rounded-sm border border-white/[0.04]"
                        style={{ backgroundColor: hex }}
                      />
                      <p className="font-inter text-[9px] text-soft-white/25 font-mono leading-tight">
                        {hex}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
