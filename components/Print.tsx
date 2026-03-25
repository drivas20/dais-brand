"use client";

import Image from "next/image";

const printImages = [
  { file: "PRINT 1.png", label: "Campaign Poster 01" },
  { file: "PRINT 2.png", label: "Campaign Poster 02" },
  { file: "PRINT 3.png", label: "Campaign Poster 03" },
  { file: "PRINT 4.png", label: "Campaign Poster 04" },
];

export default function Print() {
  return (
    <section id="print" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="section-label">08 — Brand on Print</span>
          <h2 className="font-barlow font-bold text-4xl text-soft-white mt-4 tracking-tight">
            Print & Poster
          </h2>
          <p className="font-inter text-soft-white/40 text-sm mt-3 max-w-xl leading-relaxed">
            Four campaign poster colorways. Each maps to a product tier and gradient system.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {printImages.map((p) => (
            <div key={p.file} className="flex flex-col gap-3">
              <div className="relative overflow-hidden rounded-sm bg-[#0D0D0D]" style={{ aspectRatio: "3/4" }}>
                <Image
                  src={`/images/${p.file}`}
                  alt={p.label}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-inter text-xs text-soft-white/60">{p.label}</p>
                <p className="font-inter text-[10px] text-soft-white/25 mt-0.5">Print — 3:4 aspect</p>
              </div>
            </div>
          ))}
        </div>

        {/* Print specs */}
        <div className="mt-12 p-6 border border-white/[0.06] rounded-sm">
          <span className="sub-label">Print Specifications</span>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Format", value: "A2 / 24×36in" },
              { label: "Color Mode", value: "CMYK + Spot" },
              { label: "Bleed", value: "3mm / 0.125in" },
              { label: "Min. Font Size", value: "7pt Inter" },
            ].map((spec) => (
              <div key={spec.label}>
                <p className="font-inter text-[10px] text-soft-white/25 tracking-[0.14em] uppercase">
                  {spec.label}
                </p>
                <p className="font-inter text-sm text-soft-white/70 mt-1">{spec.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
