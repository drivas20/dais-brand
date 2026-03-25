"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-start pt-32 pb-0 px-6 overflow-hidden"
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(26,188,170,0.07) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Faint grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,245,243,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,245,243,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col items-center text-center gap-8 max-w-5xl w-full">
        {/* Wordmark */}
        <h1
          className="font-barlow font-light leading-none tracking-[0.04em] uppercase select-none"
          style={{ fontSize: "clamp(80px, 18vw, 220px)", color: "#F5F5F3" }}
        >
          DAIS
        </h1>

        {/* Tagline */}
        <p
          className="font-instrument italic text-soft-white/70 leading-relaxed"
          style={{ fontSize: "clamp(18px, 2.5vw, 28px)" }}
        >
          The intelligence layer that changes what&rsquo;s next.
        </p>

        {/* Scroll cue */}
        <div className="flex flex-col items-center gap-3">
          <span className="section-label">Brand Guide</span>
          <div className="w-px h-12 bg-gradient-to-b from-teal/40 to-transparent" />
        </div>

        {/* Automation image — full, hugged */}
        <div className="w-full mt-4">
          <Image
            src="/images/automation.png"
            alt="Dais campaign visual"
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>
      </div>

      {/* Version badge */}
      <div className="absolute bottom-8 right-8">
        <span className="sub-label">2025 — Conceptual</span>
      </div>
    </section>
  );
}
