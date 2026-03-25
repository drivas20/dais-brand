"use client";

import Image from "next/image";
import { DaisWordmark } from "./DaisLogo";

// ─── Social Presence ───────────────────────────────────────────────────────

export function SocialPresence() {
  return (
    <section id="social" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="section-label">07 — Social Presence</span>
          <h2 className="font-barlow font-bold text-4xl text-soft-white mt-4 tracking-tight">
            Social Presence
          </h2>
          <p className="font-inter text-soft-white/40 text-sm mt-3 max-w-xl leading-relaxed">
            1:1 format. Each tier has a canonical gradient and tag treatment.
          </p>
        </div>

        {/* 3 social images */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {["SOCIAL 1.png", "SOCIAL 2.png", "SOCIAL 3.png"].map((file, i) => (
            <div key={file} className="flex flex-col gap-3">
              <div className="rounded-sm overflow-hidden bg-[#0D0D0D]">
                <Image
                  src={`/images/${file}`}
                  alt={`Social — 0${i + 1}`}
                  width={0}
                  height={0}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
              <p className="font-inter text-[10px] text-soft-white/30">
                Social — 0{i + 1}
              </p>
            </div>
          ))}
        </div>

        {/* LinkedIn — standalone */}
        <div className="border-t border-white/[0.06] pt-12">
          <p className="font-inter text-[10px] text-soft-white/30 tracking-[0.16em] uppercase mb-6">
            LinkedIn
          </p>
          <div className="max-w-sm flex flex-col gap-3">
            <div className="rounded-sm overflow-hidden bg-[#0D1825]">
              <Image
                src="/images/LINKEDIN.png"
                alt="LinkedIn social card"
                width={0}
                height={0}
                sizes="33vw"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
            <p className="font-inter text-[10px] text-soft-white/30">
              LinkedIn — Professional network
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Web Hero ──────────────────────────────────────────────────────────────

function WebHeroMockup() {
  return (
    <div className="relative w-full rounded-sm overflow-hidden border border-white/10">
      {/* Browser chrome */}
      <div className="bg-[#1a1a1a] border-b border-white/10 px-4 py-2.5 flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
        </div>
        <div className="flex-1 bg-[#111] rounded px-3 py-1 max-w-xs mx-auto">
          <p className="font-inter text-[10px] text-white/25 text-center">dais.co</p>
        </div>
      </div>

      {/* Mockup nav */}
      <div
        className="px-8 py-4 border-b flex items-center justify-between"
        style={{
          background: "rgba(13,13,13,0.95)",
          borderBottomColor: "rgba(255,255,255,0.05)",
        }}
      >
        <DaisWordmark markColor="#1ABCAA" textColor="#F5F5F3" size="sm" />
        <div className="hidden sm:flex gap-6">
          {["Product", "Pricing", "Docs", "Blog"].map((l) => (
            <span key={l} className="font-inter text-[10px] text-soft-white/30 tracking-[0.12em] uppercase">
              {l}
            </span>
          ))}
        </div>
        <span className="font-inter text-[10px] bg-teal/10 border border-teal/30 text-teal px-3 py-1.5 rounded-sm tracking-[0.1em] uppercase">
          Get Started
        </span>
      </div>

      {/* Hero text */}
      <div
        className="px-8 py-16 flex flex-col items-center text-center"
        style={{ background: "#0D0D0D" }}
      >
        <div className="space-y-6 max-w-xl">
          <p className="font-inter text-[10px] text-teal/70 tracking-[0.3em] uppercase">
            AI Infrastructure
          </p>
          <h2
            className="font-barlow font-light text-soft-white leading-none tracking-tight"
            style={{ fontSize: "clamp(28px, 5vw, 56px)" }}
          >
            The intelligence layer.
          </h2>
          <p className="font-instrument italic text-soft-white/50 text-lg">
            What changes next?
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button className="font-inter text-[11px] tracking-[0.14em] uppercase bg-teal text-[#0D0D0D] px-5 py-2.5 rounded-sm font-bold">
              Start building
            </button>
            <button className="font-inter text-[11px] tracking-[0.14em] uppercase text-soft-white/50 px-5 py-2.5 border border-white/10 rounded-sm">
              See docs
            </button>
          </div>
        </div>
      </div>

      {/* Automation image — full, hugged */}
      <div className="w-full" style={{ background: "#0D0D0D" }}>
        <Image
          src="/images/automation.png"
          alt="Automation campaign visual"
          width={0}
          height={0}
          sizes="100vw"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>
    </div>
  );
}

export function WebHero() {
  return (
    <section id="web-hero" className="py-24 px-6 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="section-label">09 — Web Hero</span>
          <h2 className="font-barlow font-bold text-4xl text-soft-white mt-4 tracking-tight">
            Web Hero
          </h2>
          <p className="font-inter text-soft-white/40 text-sm mt-3 max-w-xl leading-relaxed">
            Brand applied at screen resolution. Web hero layout and type hierarchy.
          </p>
        </div>
        <WebHeroMockup />
      </div>
    </section>
  );
}
