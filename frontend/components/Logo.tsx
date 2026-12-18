export default function Logo({ size = 40, dark = false }: { size?: number; dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="TourFlow AI logo" width={size} height={size} className="shrink-0 rounded-[22%] shadow-sm" />
      <span className={`text-xl font-extrabold tracking-tight ${dark ? "text-white" : "text-ink-900"}`}>
        TourFlow <span className={dark ? "text-brand-300" : "text-brand-600"}>AI</span>
      </span>
    </span>
  );
}
