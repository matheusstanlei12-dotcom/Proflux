import type { PropsWithChildren } from "react";

type GlassCardProps = PropsWithChildren<{
  className?: string;
  accent?: "blue" | "green" | "neutral";
}>;

const accents = {
  blue: "before:from-cyanGlow/70 before:via-electric/30",
  green: "before:from-techGreen/55 before:via-cyanGlow/25",
  neutral: "before:from-white/35 before:via-cyanGlow/20",
};

export function GlassCard({ children, className = "", accent = "blue" }: GlassCardProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] p-6 shadow-card backdrop-blur-xl transition duration-300 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:to-transparent after:absolute after:inset-y-0 after:-left-1/2 after:w-1/3 after:skew-x-[-18deg] after:bg-white/[0.08] after:opacity-0 after:transition after:duration-700 hover:-translate-y-1 hover:border-cyanGlow/35 hover:bg-white/[0.085] hover:shadow-glow hover:after:left-[120%] hover:after:opacity-100 ${accents[accent]} ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.09),transparent_34%,rgba(25,217,255,0.07))] opacity-70" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
