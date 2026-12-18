"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, type Trip, type ItineraryItem, type Disruption, type Pricing, type NotificationItem } from "@/lib/client-api";
import { useAuth } from "@/components/AuthProvider";
import { Button, Badge, Spinner, EmptyState, ErrorState, fmtMoney, fmtDate, fmtTime } from "@/components/ui";

type Loaded = {
  trips: Trip[];
  notifications: NotificationItem[];
  focusId: string | null;
  focusItems: ItineraryItem[];
  focusDisruptions: Disruption[];
  pricing: Pricing | null;
};

function isActive(t: Trip) {
  return ["IN_PROGRESS", "DISRUPTED", "BOOKED", "READY"].includes(t.status);
}
function dayKey(d: string) { return new Date(d).toDateString(); }
function fmtDay(d: string) {
  return new Date(d).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short" });
}
function fmtRange(t: Trip) {
  const s = new Date(t.start_date), e = new Date(t.end_date);
  const sm = s.toLocaleDateString("en-IN", { month: "long" });
  const em = e.toLocaleDateString("en-IN", { month: "long" });
  return sm === em
    ? `${s.getDate()}–${e.getDate()} ${sm}`
    : `${s.getDate()} ${sm} – ${e.getDate()} ${em}`;
}

export default function TravelerDashboard() {
  const { profile } = useAuth();
  const [data, setData] = useState<Loaded | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    setError("");
    setData(null);
    try {
      const [trips, notifications] = await Promise.all([
        api<Trip[]>("/api/v1/trips"),
        api<NotificationItem[]>("/api/v1/notifications?unread_only=true"),
      ]);
      let focusItems: ItineraryItem[] = [];
      let focusDisruptions: Disruption[] = [];
      let pricing: Pricing | null = null;
      const now = new Date();
      const focus =
        trips.find((t) => t.status === "IN_PROGRESS" || t.status === "DISRUPTED") ||
        trips
          .filter((t) => new Date(t.start_date) >= new Date(now.toDateString()) && t.status !== "CANCELLED")
          .sort((a, b) => a.start_date.localeCompare(b.start_date))[0] ||
        trips[0];
      if (focus) {
        const [items, disruptions, p] = await Promise.all([
          api<ItineraryItem[]>(`/api/v1/trips/${focus.id}/itinerary`),
          api<Disruption[]>(`/api/v1/trips/${focus.id}/disruptions`),
          api<Pricing>(`/api/v1/trips/${focus.id}/pricing`).catch(() => null),
        ]);
        focusItems = items;
        focusDisruptions = disruptions;
        pricing = p;
      }
      setData({ trips, notifications, focusId: focus?.id ?? null, focusItems, focusDisruptions, pricing });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load dashboard.");
    }
  };

  useEffect(() => { load(); }, []);

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!data) return <Spinner />;

  const now = new Date();
  const focus = data.trips.find((t) => t.id === data.focusId) || null;
  const openDisruptions = data.focusDisruptions.filter((d) => d.status === "OPEN");
  const items = [...data.focusItems]
    .filter((i) => i.status !== "CANCELLED")
    .sort((a, b) => a.start_time.localeCompare(b.start_time));
  // Timeline day: today/next upcoming day with items, else first day
  const nextItem = items.find((i) => new Date(i.start_time) >= now);
  const timelineDay = nextItem ? dayKey(nextItem.start_time) : items[0] ? dayKey(items[0].start_time) : null;
  const dayItems = timelineDay ? items.filter((i) => dayKey(i.start_time) === timelineDay) : [];
  const dayNumber = focus && timelineDay
    ? Math.max(1, Math.round((new Date(timelineDay).getTime() - new Date(new Date(focus.start_date).toDateString()).getTime()) / 86400000) + 1)
    : 1;
  const dayCost = dayItems.reduce((s, i) => s + (i.cost || 0), 0);
  const locations = [...new Set(dayItems.map((i) => i.location).filter(Boolean))] as string[];
  const p = data.pricing;
  const breakdown = p ? [
    { label: "Stay", value: p.accommodation },
    { label: "Activities", value: p.activities },
    { label: "Transport", value: p.transportation },
    { label: "Other", value: p.other },
  ].filter((b) => b.value > 0) : [];
  const maxBreak = Math.max(1, ...breakdown.map((b) => b.value));
  const buffer = focus?.budget != null && p ? focus.budget - p.estimated_total : null;
  const fuelPct = focus?.budget && p ? Math.min(100, Math.max(0, Math.round((p.estimated_total / focus.budget) * 100))) : null;

  const stats = focus ? [
    {
      label: "Total budget",
      value: fmtMoney(focus.budget, focus.currency),
      sub: p ? `${fmtMoney(p.estimated_total, p.currency)} planned` : "No estimate yet",
    },
    {
      label: "Days",
      value: String(focus.duration_days || "—"),
      sub: items.length ? `${items.length} stop${items.length > 1 ? "s" : ""} routed` : "No stops yet",
    },
    {
      label: "Travel style",
      value: focus.travel_style ? focus.travel_style.replace(/^\w/, (c) => c.toUpperCase()) : "Not set",
      sub: focus.destination,
    },
    {
      label: "Saved trips",
      value: String(data.trips.length),
      sub: [...new Set(data.trips.map((t) => t.destination))].slice(0, 3).join(" · ") || "—",
    },
  ] : [];

  return (
    <div className="mx-auto max-w-6xl">
      {/* Topbar */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900">
            {focus ? `${focus.destination}, ${fmtRange(focus)}` : `Namaste${profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}`}
          </h1>
          <p className="mt-1 text-sm text-ink-500">
            {focus
              ? <>Your AI itinerary · {focus.status.replace(/_/g, " ")}{focus.budget != null && <> · costed against {fmtMoney(focus.budget, focus.currency)}</>}</>
              : "Your trips, budget, and alerts — all in one place."}
          </p>
        </div>
        <Link href="/traveler/trips/new"
          className="rounded-full bg-ink-900 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 active:scale-95">
          + New trip
        </Link>
      </div>

      {openDisruptions.length > 0 && focus && (
        <Link href={`/traveler/trips/${focus.id}`}>
          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4">
            <span className="text-2xl">⚠️</span>
            <div>
              <p className="font-bold text-red-800">
                {openDisruptions.length} open disruption{openDisruptions.length > 1 ? "s" : ""} on “{focus.title}”
              </p>
              <p className="text-sm text-red-600">Tap to analyze impact and choose a recovery option →</p>
            </div>
          </div>
        </Link>
      )}

      {data.trips.length === 0 || !focus ? (
        <EmptyState
          title="No trips yet"
          hint="Create your first trip and let TourFlow AI personalize it for you."
          action={<Link href="/traveler/trips/new"><Button>Plan your first trip</Button></Link>}
        />
      ) : (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-3xl border border-brand-200 bg-white p-5 shadow-card">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink-500">{s.label}</p>
                <p className="mt-2 truncate text-3xl font-extrabold tracking-tight text-ink-900">{s.value}</p>
                <p className="mt-1 truncate text-sm font-semibold text-brand-600">{s.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1.9fr_1fr]">
            {/* Itinerary timeline */}
            <section className="rounded-3xl border border-brand-200 bg-white p-6 shadow-card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-ink-900">
                    {dayItems.length ? `Day ${dayNumber} — ${focus.destination}` : "Itinerary"}
                  </h2>
                  <p className="mt-0.5 text-sm text-ink-500">
                    {dayItems.length
                      ? `${fmtDay(dayItems[0].start_time)} · ${dayItems.length} stop${dayItems.length > 1 ? "s" : ""}${dayCost > 0 ? ` · ${fmtMoney(dayCost, focus.currency)}` : ""}`
                      : "No stops planned yet for this trip."}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/traveler/trips/${focus.id}/itinerary`}
                    className="rounded-full border border-brand-200 px-4 py-2 text-sm font-bold text-brand-700 transition hover:bg-brand-50 active:scale-95">
                    Edit itinerary
                  </Link>
                  <Link href={`/traveler/trips/${focus.id}`}
                    className="rounded-full bg-brand-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-600 active:scale-95">
                    Open trip
                  </Link>
                </div>
              </div>

              {dayItems.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-dashed border-brand-200 bg-brand-50 px-5 py-10 text-center">
                  <p className="font-semibold text-ink-900">Nothing on the timeline yet</p>
                  <p className="mt-1 text-sm text-ink-500">Add flights, stays, and activities to build your day-by-day plan.</p>
                </div>
              ) : (
                <ol className="relative mt-2 divide-y divide-brand-100 before:absolute before:bottom-6 before:left-[76px] before:top-6 before:border-l-2 before:border-dashed before:border-brand-200 sm:before:left-[92px]">
                  {dayItems.map((i) => (
                    <li key={i.id} className="tf-rise relative flex gap-4 py-4 sm:gap-6" style={{ animationDelay: `${dayItems.indexOf(i) * 80}ms` }}>
                      <span className="absolute left-[70px] top-6 z-10 h-3.5 w-3.5 rounded-full border-[3px] border-brand-500 bg-white sm:left-[86px]" aria-hidden="true" />
                      <span className="w-14 shrink-0 pt-0.5 font-mono text-sm font-bold text-brand-600">{fmtTime(i.start_time)}</span>
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-ink-900">{i.title}</p>
                        {(i.description || i.location) && (
                          <p className="mt-0.5 text-sm text-ink-500">{i.description || i.location}</p>
                        )}
                        {i.description && i.location && <p className="text-sm text-ink-500">📍 {i.location}</p>}
                      </div>
                      <span className="shrink-0 font-bold text-ink-900">
                        {i.cost ? fmtMoney(i.cost, i.currency || focus.currency) : "Free"}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </section>

            {/* Right column */}
            <div className="space-y-5">
              <section className="rounded-3xl border border-brand-200 bg-white p-6 shadow-card">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-lg font-extrabold text-ink-900">Budget breakdown</h2>
                  <Link href={`/traveler/trips/${focus.id}/budget`} className="text-sm font-bold text-brand-600 hover:underline">Full view</Link>
                </div>
                {p ? (
                  <>
                    <p className="mt-0.5 text-sm text-ink-500">
                      {fmtMoney(p.estimated_total, p.currency)} planned
                      {buffer != null && <> · {buffer >= 0 ? `${fmtMoney(buffer, focus.currency)} buffer` : `${fmtMoney(-buffer, focus.currency)} over budget`}</>}
                    </p>
                    {fuelPct != null && (
                      <div className="mt-4">
                        <div className="flex justify-between font-mono text-[11px] font-bold tracking-widest text-ink-500">
                          <span>⛽ BUDGET FUEL</span><span className={fuelPct > 100 ? "text-red-600" : "text-brand-600"}>{fuelPct}% USED</span>
                        </div>
                        <div className="mt-1.5 h-3 overflow-hidden rounded-full border border-brand-200 bg-brand-50">
                          <div className={`h-full rounded-full transition-all duration-1000 ${fuelPct > 90 ? "bg-red-400" : "bg-gradient-to-r from-brand-300 to-brand-500"}`}
                            style={{ width: `${fuelPct}%` }} />
                        </div>
                        <div className="mt-1 flex justify-between text-[10px] font-bold text-ink-500"><span>E</span><span>½</span><span>FULL</span></div>
                      </div>
                    )}
                    {breakdown.length === 0 ? (
                      <p className="mt-4 text-sm text-ink-500">No costed items yet — add prices to your itinerary stops.</p>
                    ) : (
                      <div className="mt-4 space-y-4">
                        {breakdown.map((b) => (
                          <div key={b.label}>
                            <div className="flex items-baseline justify-between text-sm">
                              <span className="text-ink-700">{b.label}</span>
                              <span className="font-bold text-ink-900">{fmtMoney(b.value, p.currency)}</span>
                            </div>
                            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-brand-50">
                              <div className="h-full rounded-full bg-brand-500 transition-all duration-700"
                                style={{ width: `${Math.max(4, Math.round((b.value / maxBreak) * 100))}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <p className="mt-2 text-sm text-ink-500">Pricing estimate unavailable right now.</p>
                )}
              </section>

              {locations.length >= 2 && (
                <section className="overflow-hidden rounded-3xl border border-brand-200 bg-gradient-to-br from-brand-100 to-brand-200 p-6 shadow-card">
                  <svg viewBox="0 0 320 90" className="w-full" aria-hidden="true">
                    <path d="M14 74 C 90 74, 120 30, 190 34 S 290 22, 314 14" fill="none"
                      stroke="#276355" strokeWidth="2.5" strokeDasharray="6 7" strokeLinecap="round" />
                    <circle cx="14" cy="74" r="7" fill="#E4EEEA" stroke="#276355" strokeWidth="3" />
                    <circle cx="190" cy="34" r="7" fill="#E4EEEA" stroke="#276355" strokeWidth="3" />
                    <circle cx="314" cy="14" r="7" fill="#3E8E7E" stroke="#123B36" strokeWidth="2" />
                  </svg>
                  <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ink-700">
                    Day {dayNumber} route · {locations.length} places
                  </p>
                  <p className="mt-1 truncate text-sm text-ink-500">{locations.join(" → ")}</p>
                </section>
              )}

              {data.notifications.length > 0 && (
                <section className="rounded-3xl border border-brand-200 bg-white p-6 shadow-card">
                  <h2 className="text-lg font-extrabold text-ink-900">Recent alerts</h2>
                  <div className="mt-3 space-y-3">
                    {data.notifications.slice(0, 4).map((n) => (
                      <div key={n.id} className="border-b border-brand-100 pb-3 last:border-0 last:pb-0">
                        <p className="text-sm font-semibold text-ink-900">{n.title}</p>
                        {n.body && <p className="mt-0.5 text-sm text-ink-500">{n.body}</p>}
                        <p className="mt-0.5 text-xs text-ink-500">{fmtDate(n.created_at)}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>

          {/* Saved trips */}
          <h2 className="mb-3 mt-8 text-lg font-extrabold text-ink-900">Your trips</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.trips.slice(0, 6).map((t, idx) => (
              <Link key={t.id} href={`/traveler/trips/${t.id}`}
                className={`tf-tilt tf-rise relative overflow-hidden rounded-3xl border bg-white shadow-card ${t.id === focus.id ? "border-brand-500" : "border-brand-200"}`}
                style={{ animationDelay: `${idx * 80}ms` }}>
                <div className="flex items-start justify-between gap-3 px-5 pt-5">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold tracking-[0.25em] text-brand-600">BOARDING PASS · TF-{String(idx + 1).padStart(3, "0")}</p>
                    <p className="mt-1 truncate text-xl font-extrabold text-ink-900">{t.destination}</p>
                    <p className="mt-0.5 truncate text-sm text-ink-500">
                      {fmtRange(t)} · {t.duration_days} days{t.travel_style ? ` · ${t.travel_style}` : ""}
                    </p>
                    <p className="truncate text-sm text-ink-500">{t.title}</p>
                  </div>
                  <span className="tf-stamp shrink-0 rounded-md border-2 border-brand-500 px-2 py-0.5 font-mono text-[10px] font-extrabold tracking-widest text-brand-600"
                    style={{ animationDelay: `${400 + idx * 140}ms` }}>{t.status.replace(/_/g, " ")}</span>
                </div>
                <div className="tf-perforation mx-4 mt-4" />
                <div className="flex items-center justify-between px-5 py-3.5">
                  <Badge value={t.status} />
                  <div className="tf-barcode h-8 w-20 opacity-70" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
