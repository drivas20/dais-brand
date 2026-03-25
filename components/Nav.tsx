"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Logo", href: "#logo" },
  { label: "Typography", href: "#typography" },
  { label: "Colors", href: "#colors" },
  { label: "Gradients", href: "#gradients" },
  { label: "Art Direction", href: "#art-direction" },
  { label: "Social", href: "#social" },
  { label: "Print", href: "#print" },
  { label: "Web Hero", href: "#web-hero" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0D0D0D]/90 backdrop-blur-md border-b border-white/[0.05]"
          : "bg-transparent border-b border-transparent"
      }`}
      style={{ borderBottomWidth: "0.5px" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#hero" className="flex items-center group">
          <span className="font-barlow font-bold text-sm tracking-[0.1em] uppercase text-soft-white">
            DAIS
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-inter text-[11px] tracking-[0.14em] uppercase text-soft-white/50 hover:text-soft-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Teal dot — brand detail */}
        <div className="w-1.5 h-1.5 rounded-full bg-teal" aria-hidden="true" />
      </div>
    </nav>
  );
}
