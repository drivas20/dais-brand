"use client";

interface DaisLogoProps {
  color?: string;
  size?: number;
}

export function DaisLogoMark({ color = "#1ABCAA", size = 40 }: DaisLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Dais logomark"
    >
      <rect x="3"  y="6"    width="34" height="4.5" rx="2.25" fill={color} fillOpacity="0.9" />
      <rect x="7"  y="13.5" width="26" height="4.5" rx="2.25" fill={color} fillOpacity="0.5" />
      <rect x="11" y="21"   width="18" height="4.5" rx="2.25" fill={color} fillOpacity="0.7" />
      <rect x="15" y="28.5" width="10" height="4.5" rx="2.25" fill={color} fillOpacity="0.3" />
    </svg>
  );
}

interface DaisWordmarkProps {
  markColor?: string;
  textColor?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function DaisWordmark({
  markColor = "#1ABCAA",
  textColor = "#F5F5F3",
  size = "md",
}: DaisWordmarkProps) {
  const sizes = {
    sm: { mark: 24, text: "text-lg" },
    md: { mark: 32, text: "text-2xl" },
    lg: { mark: 48, text: "text-4xl" },
    xl: { mark: 64, text: "text-5xl" },
  };
  const s = sizes[size];

  return (
    <div className="flex items-center gap-3">
      <DaisLogoMark color={markColor} size={s.mark} />
      <span
        className={`font-barlow font-bold tracking-[0.06em] uppercase ${s.text}`}
        style={{ color: textColor }}
      >
        DAIS
      </span>
    </div>
  );
}
