"use client";

import dynamic from "next/dynamic";

// Electric strands live inside the logo mark only (nav), lazy-loaded, never SSR'd.
// Static logo shows while loading and remains underneath as the fallback.
const ElectricLogo = dynamic(() => import("@/components/ElectricLogo"), {
  ssr: false,
  loading: () => null,
});

export default function Logo({
  size = 40,
  dark = false,
  electric = false,
}: {
  size?: number;
  dark?: boolean;
  electric?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      {electric ? (
        <span
          className="relative shrink-0 rounded-[22%] bg-gradient-to-br from-brand-900 via-[#0E332D] to-[#081F1B] shadow-sm"
          style={{ width: size, height: size }}
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-electric.svg"
            alt=""
            className="pointer-events-none absolute left-1/2 top-1/2 w-[86%] -translate-x-1/2 -translate-y-1/2"
          />
          {/* Overlay is 218% of the 44px tile so scale={0.45} traces at logo size, strands spilling around the mark */}
          <span className="absolute left-1/2 top-1/2 z-10 h-[218%] w-[218%] -translate-x-1/2 -translate-y-1/2">
            <ElectricLogo
              src="/logo-electric.svg"
              color="#ecc7ff"
              glowColor="#000000"
              scale={0.45}
              strands={6}
              bend={0.4}
              crackle={1.15}
              arcs={1.1}
              speed={3}
              interactive
              intensity={1.05}
              glow={0.75}
              thickness={1.1}
              flicker={0.35}
              fill={0.4}
              cursorIntensity={0}
              cursorRadius={40}
              theme="dark"
            />
          </span>
        </span>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src="/logo.svg" alt="TourFlow AI logo" width={size} height={size} className="shrink-0 rounded-[22%] shadow-sm" />
      )}
      <span className={`text-xl font-extrabold tracking-tight ${dark ? "text-white" : "text-ink-900"}`}>
        TourFlow <span className={dark ? "text-brand-300" : "text-brand-600"}>AI</span>
      </span>
    </span>
  );
}
