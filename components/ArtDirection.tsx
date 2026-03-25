"use client";

import Image from "next/image";

const imageSlots = [
  { file: "AI GEN 1.png", label: "Campaign — 01" },
  { file: "AI GEN 2.png", label: "Campaign — 02" },
  { file: "AI GEN 3.png", label: "Campaign — 03" },
  { file: "AI GEN 4.png", label: "Campaign — 04" },
];

export default function ArtDirection() {
  return (
    <section id="art-direction" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="section-label">06 — Art Direction</span>
          <h2 className="font-barlow font-bold text-4xl text-soft-white mt-4 tracking-tight">
            Campaign Image Library
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {imageSlots.map((slot) => (
            <div key={slot.file} className="flex flex-col gap-2">
              <div className="relative rounded-sm overflow-hidden bg-[#031A17]" style={{ aspectRatio: "9/16" }}>
                <Image
                  src={`/images/${slot.file}`}
                  alt={slot.label}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="font-inter text-[10px] text-white/40 tracking-[0.1em]">
                    {slot.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
