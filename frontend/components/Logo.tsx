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
          className="relative shrink-0 overflow-hidden rounded-[22%] bg-gradient-to-br from-brand-900 via-[#0E332D] to-[#081F1B] shadow-sm"
          style={{ width: size, height: size }}
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-electric.svg"
            alt=""
            className="pointer-events-none absolute left-1/2 top-1/2 w-[86%] -translate-x-1/2 -translate-y-1/2"
          />
          <span className="absolute inset-0">
            <ElectricLogo
              src="/logo-electric.svg"
              color="#E4EEEA"
              glowColor="#3E8E7E"
              scale={0.86}
              strands={3}
              bend={0.45}
              crackle={1.1}
              arcs={0.6}
              speed={2}
              thickness={1.1}
              glow={0.9}
              intensity={1}
              fill={0.15}
              cursorRadius={36}
              cursorIntensity={0.7}
              interactive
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
