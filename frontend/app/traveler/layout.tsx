"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AuthProvider, RequireAuth, useAuth } from "@/components/AuthProvider";

const nav = [
  { href: "/traveler", label: "Dashboard", icon: "🏠" },
  { href: "/traveler/trips/new", label: "Plan new trip", icon: "✈️" },
  { href: "/traveler/bookings", label: "Bookings", icon: "🎫" },
  { href: "/traveler/profile", label: "Profile", icon: "👤" },
];

function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, signOut } = useAuth();
  const [open, setOpen] = useState(false);

  const doSignOut = async () => {
    await signOut();
    router.push("/");
  };

  const links = (
    <>
      {nav.map((n) => {
        const active = n.href === "/traveler" ? pathname === "/traveler" : pathname.startsWith(n.href);
        return (
          <Link
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
              active ? "bg-brand-500 text-white shadow-sm" : "text-brand-100 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span className="text-lg">{n.icon}</span>
            {n.label}
          </Link>
        );
      })}
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <Link href="/traveler" className="text-lg font-extrabold tracking-tight text-ink-900">
          TourFlow <span className="text-brand-600">AI</span>
        </Link>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-ink-700"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </header>
      {open && (
        <nav className="space-y-1 border-b border-brand-900 bg-ink-900 p-4 lg:hidden">{links}</nav>
      )}

      <div className="mx-auto flex max-w-7xl">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-ink-900 p-5 lg:flex">
          <Link href="/traveler" className="px-2 text-xl font-extrabold tracking-tight text-white">
            TourFlow <span className="text-brand-300">AI</span>
          </Link>
          <nav className="mt-8 flex-1 space-y-1">{links}</nav>
          <div className="border-t border-white/10 pt-4">
            <div className="flex items-center gap-3 px-1">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-200 text-sm font-extrabold text-ink-900">
                {(profile?.full_name || profile?.email || "T").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{profile?.full_name || profile?.email}</p>
                <p className="text-xs capitalize text-brand-200">{profile?.role?.toLowerCase()}</p>
              </div>
            </div>
            <button onClick={doSignOut} className="mt-3 px-1 text-sm font-semibold text-brand-200 hover:text-white hover:underline">
              Sign out
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Mobile bottom dock */}
      <nav className="fixed inset-x-3 bottom-3 z-30 flex items-stretch justify-around rounded-3xl bg-ink-900/95 px-2 py-2 shadow-card backdrop-blur lg:hidden" aria-label="Traveler">
        {nav.map((n) => {
          const active = n.href === "/traveler" ? pathname === "/traveler" : pathname.startsWith(n.href);
          return (
            <Link key={n.href} href={n.href} aria-label={n.label}
              className={`flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 text-[10px] font-semibold transition active:scale-95 ${active ? "bg-brand-500 text-white" : "text-brand-100"}`}>
              <span className="text-lg leading-none">{n.icon}</span>
              {n.label.replace("Plan new trip", "Plan trip")}
            </Link>
          );
        })}
        <button onClick={doSignOut} aria-label="Sign out"
          className="flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 text-[10px] font-semibold text-brand-100 transition active:scale-95">
          <span className="text-lg leading-none">↩</span>Sign out
        </button>
      </nav>
      <div className="h-24 lg:hidden" />
    </div>
  );
}

export default function TravelerLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <RequireAuth roles={["TRAVELER", "OPERATOR", "ADMIN"]}>
        <Shell>{children}</Shell>
      </RequireAuth>
    </AuthProvider>
  );
}
