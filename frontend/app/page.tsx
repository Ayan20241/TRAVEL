"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Button, GhostButton, Card, Badge } from "@/components/ui";
import Logo from "@/components/Logo";

// Electric effect is hero-logo only; lazy-loaded, never SSR'd, static logo while loading.
const ElectricLogo = dynamic(() => import("@/components/ElectricLogo"), {
  ssr: false,
  loading: () => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/logo.svg" alt="TourFlow AI logo" className="absolute left-1/2 top-1/2 w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-[22%]" />
  ),
});

const steps = [
  { n: "01", icon: "🧭", title: "Discover", text: "Tell us where you want to go and what you love — history, food, adventure, slow mornings." },
  { n: "02", icon: "🎯", title: "Personalize", text: "AI recommends experiences matched to your budget, pace, and travel style." },
  { n: "03", icon: "🗓️", title: "Plan", text: "Build a day-by-day itinerary with flights, stays, activities, and transfers." },
  { n: "04", icon: "🧾", title: "Price", text: "See a transparent cost breakdown — base, extras, discounts — before you commit." },
  { n: "05", icon: "🎟️", title: "Book", text: "Confirm your trip and keep every booking in one place." },
  { n: "06", icon: "🛟", title: "Adapt", text: "Flight delayed? The engine analyzes impact and offers ranked recovery options instantly." },
];

const destinations = [
  { city: "Paris", code: "CDG", price: "₹12,000", tag: "Culture", rot: "-2deg" },
  { city: "Kyoto", code: "KIX", price: "₹10,000", tag: "Foodie", rot: "1.5deg" },
  { city: "Bali", code: "DPS", price: "₹7,000", tag: "Relaxed", rot: "-1deg" },
  { city: "Rome", code: "FCO", price: "₹11,000", tag: "History", rot: "2deg" },
  { city: "Dubai", code: "DXB", price: "₹15,000", tag: "Explorer", rot: "-1.5deg" },
];
const heroCards = [
  { city: "Paris", code: "CDG", price: "₹12,000", tag: "🏛️ Culture", art: "🗼", note: "Louvre · Seine · Le Marais", grad: "from-brand-300 via-brand-500 to-brand-900" },
  { city: "Kyoto", code: "KIX", price: "₹10,000", tag: "🍜 Foodie", art: "⛩️", note: "Nishiki Market · tea house", grad: "from-brand-200 via-brand-300 to-brand-700" },
  { city: "Bali", code: "DPS", price: "₹7,000", tag: "🌿 Relaxed", art: "🌴", note: "Ubud · rice fields · sunset", grad: "from-brand-500 via-brand-700 to-brand-900" },
];

const marquee = ["PARIS","KYOTO","BALI","ROME","DUBAI","LISBON","SEOUL","CAIRO","REYKJAVIK","MARRAKECH"];

const features = [
  { icon: "✨", title: "AI-assisted planning", text: "Recommendations, itinerary suggestions, and ranked recovery options — always validated by deterministic engines." },
  { icon: "⚡", title: "Dynamic disruption engine", text: "Delays ripple through your itinerary; the system classifies every item as broken, at-risk, or unaffected." },
  { icon: "💰", title: "Honest pricing", text: "The backend recalculates every total — frontend numbers are never authoritative." },
  { icon: "🛡️", title: "Secure by design", text: "Supabase Auth, JWT validation, RBAC, and row-level security on every table." },
  { icon: "🗺️", title: "Operator console", text: "Operators monitor tours, disruptions, vendors, and schedules from one dashboard." },
  { icon: "📱", title: "Responsive everywhere", text: "A polished experience on desktop, tablet, and mobile — with real loading and error states." },
];


const personas = [
  { id: "foodie", label: "🍜 Foodie", city: "Kyoto", budget: "₹10,000", plan: [
    ["09:00", "Nishiki Market tasting walk", "₹900"],
    ["13:00", "Ramen alley lunch, chef's pick", "₹650"],
    ["17:30", "Tea house ceremony", "₹1,200"],
    ["20:00", "Pontocho Alley dinner crawl", "₹1,800"],
  ]},
  { id: "explorer", label: "🧭 Explorer", city: "Dubai", budget: "₹15,000", plan: [
    ["08:00", "Old Dubai creek + souks", "₹500"],
    ["12:30", "Desert safari pickup", "₹3,400"],
    ["17:00", "Dune sunset + camp dinner", "₹2,100"],
    ["21:00", "Marina night walk", "Free"],
  ]},
  { id: "relaxed", label: "🌿 Relaxed", city: "Bali", budget: "₹7,000", plan: [
    ["09:30", "Slow breakfast, rice-field view", "₹450"],
    ["11:00", "Ubud temple + gardens", "₹600"],
    ["15:00", "Spa + pool afternoon", "₹1,500"],
    ["18:30", "Sunset beach dinner", "₹1,100"],
  ]},
  { id: "culture", label: "🏛️ Culture", city: "Paris", budget: "₹12,000", plan: [
    ["09:00", "Louvre, timed entry", "₹1,900"],
    ["13:00", "Seine walk + book stalls", "Free"],
    ["16:00", "Montmartre + Sacré-Cœur", "₹700"],
    ["20:00", "Bistro dinner, Le Marais", "₹2,400"],
  ]},
  { id: "history", label: "📜 History", city: "Rome", budget: "₹11,000", plan: [
    ["08:30", "Colosseum, early entry", "₹1,700"],
    ["12:00", "Roman Forum walk", "₹900"],
    ["15:30", "Trastevere lanes + gelato", "₹550"],
    ["19:30", "Piazza Navona evening", "Free"],
  ]},
];

const faqs = [
  { q: "How does TourFlow build my itinerary?", a: "Tell it your destination, budget, dates and travel style. It assembles a day-by-day plan with stays, activities and transfers, then prices everything with a transparent breakdown before you book." },
  { q: "What happens if my flight is delayed?", a: "The disruption engine checks every item in your itinerary, marks it broken, at-risk or unaffected, and ranks recovery options by cost and impact. You pick one tap — the itinerary rebuilds and the change is audit-logged." },
  { q: "Are the prices real?", a: "Starter destinations show seeded sample budgets. Inside your trip, totals are recalculated by the backend pricing engine — the frontend never invents a number." },
  { q: "Can I plan on my phone?", a: "Yes. The dashboard, itinerary timeline and budget view are built mobile-first with a bottom dock, swipeable cards and large tap targets." },
  { q: "I run a tour business. Is there an operator side?", a: "Yes — the operator console monitors tours, disruptions, vendors and schedules from one dashboard, with role-based access." },
];

export default function LandingPage() {
  const [persona, setPersona] = useState(personas[0]);
  const [openFaq, setOpenFaq] = useState(0);
  const [recovery, setRecovery] = useState(0);
  useEffect(() => {
    const els = document.querySelectorAll(".tf-reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("tf-in"); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Nav */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label="TourFlow AI home"><Logo size={44} /></Link>
        <div className="flex items-center gap-3">
          <Link href="/operator" className="hidden text-sm font-medium text-ink-500 hover:text-ink-900 sm:block">
            Operator console
          </Link>
          <Link href="/login"><GhostButton className="rounded-full px-5">Log in</GhostButton></Link>
          <Link href="/register"><Button className="rounded-full px-5">Get started</Button></Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-100 via-slate-50 to-slate-50" />
        <svg className="pointer-events-none absolute inset-x-0 top-6 mx-auto w-full max-w-5xl opacity-70" viewBox="0 0 900 220" fill="none" aria-hidden="true">
          <path id="tf-hero-route" d="M30 180 C 220 40, 420 210, 600 90 S 820 40, 872 70" stroke="#3E8E7E" strokeWidth="2.5" strokeDasharray="7 8" strokeLinecap="round" className="tf-route-dash" />
          <circle cx="30" cy="180" r="6" fill="#E4EEEA" stroke="#276355" strokeWidth="3" />
          <circle cx="872" cy="70" r="7" fill="#3E8E7E" stroke="#123B36" strokeWidth="2" />
          <text x="18" y="208" fontSize="13" fontFamily="monospace" fontWeight="700" fill="#276355">HOME</text>
          <text x="812" y="48" fontSize="13" fontFamily="monospace" fontWeight="700" fill="#276355">ANYWHERE</text>
          <g fontSize="26">
            <text>✈
              <animateMotion dur="9s" repeatCount="indefinite" rotate="auto">
                <mpath href="#tf-hero-route" />
              </animateMotion>
            </text>
          </g>
        </svg>
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-14 text-center sm:pt-24">
          {/* Floating destination collage (desktop sides, like a travel pinboard) */}
          <div className="pointer-events-none absolute inset-0 z-20 hidden xl:block" aria-hidden="false">
            <Link href="/register" className="tf-float pointer-events-auto absolute left-0 top-16 w-[205px] text-left" style={{ ["--tf-rot" as string]: "-4deg", animationDelay: "0s" }}>
              <span className="tf-hero-card block overflow-hidden rounded-3xl border border-white/70 bg-white shadow-card">
                <span className={`relative block bg-gradient-to-br ${heroCards[0].grad} px-5 pb-5 pt-4 text-white`}>
                  <span className="absolute -right-2 -top-3 text-6xl opacity-30">{heroCards[0].art}</span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-brand-100">BOARDING PASS · {heroCards[0].code}</span>
                  <span className="mt-6 block text-3xl font-extrabold">{heroCards[0].city}</span>
                  <span className="mt-1 block text-xs text-brand-100">{heroCards[0].note}</span>
                </span>
                <span className="flex items-center justify-between px-5 py-3.5">
                  <span><span className="block text-[10px] font-bold uppercase tracking-widest text-ink-500">From</span><b className="text-lg text-ink-900">{heroCards[0].price}</b></span>
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-700">{heroCards[0].tag}</span>
                </span>
              </span>
            </Link>
            <div className="tf-float pointer-events-auto absolute left-10 top-[355px]" style={{ ["--tf-rot" as string]: "2deg", animationDelay: "1.2s" }}>
              <span className="tf-hero-card flex items-center gap-3 rounded-2xl border border-brand-200 bg-white/95 px-4 py-3 text-left shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-lg text-white">✓</span>
                <span><b className="block text-sm text-ink-900">Day 1 planned</b><span className="text-xs text-ink-500">4 stops · ₹4,300 costed</span></span>
              </span>
            </div>
            <Link href="/register" className="tf-float pointer-events-auto absolute right-0 top-28 w-[205px] text-left" style={{ ["--tf-rot" as string]: "3.5deg", animationDelay: ".6s" }}>
              <span className="tf-hero-card block overflow-hidden rounded-3xl border border-white/70 bg-white shadow-card">
                <span className={`relative block bg-gradient-to-br ${heroCards[1].grad} px-5 pb-5 pt-4 text-white`}>
                  <span className="absolute -right-2 -top-3 text-6xl opacity-30">{heroCards[1].art}</span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-brand-100">BOARDING PASS · {heroCards[1].code}</span>
                  <span className="mt-6 block text-3xl font-extrabold">{heroCards[1].city}</span>
                  <span className="mt-1 block text-xs text-brand-100">{heroCards[1].note}</span>
                </span>
                <span className="flex items-center justify-between px-5 py-3.5">
                  <span><span className="block text-[10px] font-bold uppercase tracking-widest text-ink-500">From</span><b className="text-lg text-ink-900">{heroCards[1].price}</b></span>
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-700">{heroCards[1].tag}</span>
                </span>
              </span>
            </Link>
            <Link href="/register" className="tf-float pointer-events-auto absolute right-8 top-[330px] w-[190px] text-left" style={{ ["--tf-rot" as string]: "-2.5deg", animationDelay: "1.8s" }}>
              <span className="tf-hero-card block overflow-hidden rounded-3xl border border-white/70 bg-white shadow-card">
                <span className={`relative block bg-gradient-to-br ${heroCards[2].grad} px-5 pb-4 pt-4 text-white`}>
                  <span className="absolute -right-2 -top-3 text-5xl opacity-30">{heroCards[2].art}</span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-brand-100">{heroCards[2].code} · {heroCards[2].tag}</span>
                  <span className="mt-4 block text-2xl font-extrabold">{heroCards[2].city}</span>
                </span>
                <span className="flex items-center justify-between px-5 py-3">
                  <b className="text-ink-900">{heroCards[2].price}</b>
                  <span className="tf-barcode h-7 w-14 opacity-70" aria-hidden="true" />
                </span>
              </span>
            </Link>
            <div className="tf-float pointer-events-auto absolute right-16 top-[438px]" style={{ ["--tf-rot" as string]: "-1deg", animationDelay: ".3s" }}>
              <span className="tf-hero-card block rounded-full border border-brand-200 bg-ink-900 px-4 py-2.5 text-xs font-bold text-white shadow-card">🍜 Foodie match · Kyoto ₹10,000</span>
            </div>
          </div>
          {/* Electric TF desk-globe logo (React Bits ElectricLogo, logo only) */}
          <div className="relative z-10 mx-auto mt-2 aspect-square w-[min(82vw,400px)] overflow-hidden rounded-[2rem] border border-brand-700/40 bg-gradient-to-br from-brand-900 via-[#0E332D] to-[#081F1B] shadow-card sm:w-[400px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-electric.svg" alt="" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-[22%] opacity-95" />
            <div className="absolute inset-0">
              <ElectricLogo
                src="/logo-electric.svg"
                color="#E4EEEA"
                glowColor="#3E8E7E"
                scale={0.82}
                strands={5}
                bend={0.6}
                crackle={1.5}
                arcs={1}
                speed={2.5}
                thickness={1.8}
                glow={1.3}
                intensity={1.25}
                fill={0.25}
                interactive
                theme="dark"
              />
            </div>
            <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center font-mono text-[10px] font-bold tracking-[0.3em] text-brand-200/80">TOURFLOW AI · HOVER / TAP</p>
          </div>
          <h1 className="mx-auto mt-10 max-w-3xl text-4xl font-extrabold tracking-tight text-ink-900 sm:text-6xl">
            Trips that plan themselves — and <span className="text-brand-600">adapt</span> when plans break
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-500">
            TourFlow AI is a personalized, dynamic tour planning and operations platform.
            Discover, personalize, price, book — then let the disruption engine handle the chaos.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/register"><Button className="rounded-full px-8 py-3.5 text-base shadow-card">Start planning free →</Button></Link>
            <Link href="/login"><GhostButton className="rounded-full px-8 py-3.5 text-base">Log in</GhostButton></Link>
          </div>
          <p className="mt-4 text-sm text-ink-500">
            Run a tour business? <Link href="/operator" className="font-semibold text-brand-600 hover:underline">Open the operator console</Link>
          </p>

          {/* Destination swipe row (phone/tablet hero collage) */}
          <div className="-mx-6 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-3 text-left xl:hidden" aria-label="Starter destinations">
            {heroCards.map((d, i) => (
              <Link key={d.code} href="/register" className="tf-rise min-w-[200px] snap-center overflow-hidden rounded-3xl border border-white/70 bg-white shadow-card active:scale-[0.98]" style={{ animationDelay: `${i * 110}ms` }}>
                <span className={`relative block bg-gradient-to-br ${d.grad} px-5 pb-4 pt-4 text-white`}>
                  <span className="absolute -right-2 -top-3 text-5xl opacity-30">{d.art}</span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.25em] text-brand-100">BOARDING PASS · {d.code}</span>
                  <span className="mt-5 block text-2xl font-extrabold">{d.city}</span>
                  <span className="mt-0.5 block text-xs text-brand-100">{d.note}</span>
                </span>
                <span className="flex items-center justify-between px-5 py-3">
                  <b className="text-ink-900">{d.price}</b>
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-700">{d.tag}</span>
                </span>
              </Link>
            ))}
            <div className="flex min-w-[170px] snap-center items-center rounded-3xl border border-dashed border-brand-300 bg-white/60 px-5 py-4">
              <p className="text-sm text-ink-700"><b className="text-ink-900">✓ Day 1 planned</b><br /><span className="text-xs text-ink-500">4 stops · costed against your budget</span></p>
            </div>
          </div>

          {/* Planner preview (sample) */}
          <div className="tf-reveal mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl border border-brand-200 bg-white text-left shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-100 px-6 py-4">
              <p className="flex items-center gap-2.5 font-bold text-ink-900">
                <span className="tf-pulse-dot h-2.5 w-2.5 rounded-full bg-brand-500" />
                Kyoto · 5 days · Foodie
              </p>
              <span className="rounded-full bg-brand-50 px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-brand-700">SAMPLE PLAN</span>
            </div>
            <div className="grid gap-0 sm:grid-cols-[1.4fr_1fr]">
              <div className="px-6 py-5">
                <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-brand-600">DAY 1 · JOURNEY PATH</p>
                <div className="mt-4 space-y-4 border-l-2 border-dashed border-brand-200 pl-5">
                  {[["09:00","Arashiyama bamboo grove","₹400"],["13:00","Nishiki Market tasting walk","₹900"],["17:30","Tea house ceremony","₹1,200"],["20:00","Pontocho Alley dinner","₹1,800"]].map(([t, title, cost]) => (
                    <div key={title} className="relative flex items-baseline justify-between gap-3">
                      <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-white bg-brand-500 shadow" />
                      <p className="text-sm text-ink-700"><b className="font-mono text-brand-700">{t}</b>&nbsp;&nbsp;{title}</p>
                      <b className="text-sm text-ink-900">{cost}</b>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-brand-100 bg-brand-50/60 px-6 py-5 sm:border-l sm:border-t-0">
                <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-brand-600">BUDGET FUEL</p>
                <p className="mt-3 text-3xl font-extrabold text-ink-900">₹6,400 <span className="text-base font-semibold text-ink-500">/ ₹10,000</span></p>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-white">
                  <div className="tf-bar-anim h-full rounded-full bg-gradient-to-r from-brand-300 to-brand-500" style={{ width: "64%" }} />
                </div>
                <p className="mt-2 flex justify-between font-mono text-[11px] font-bold text-ink-500"><span>E</span><span>64% PLANNED</span><span>FULL</span></p>
                <div className="mt-5 space-y-2 text-sm text-ink-700">
                  <p className="flex justify-between"><span>🏨 Stay</span><b>₹2,800</b></p>
                  <p className="flex justify-between"><span>🍜 Food</span><b>₹2,100</b></p>
                  <p className="flex justify-between"><span>🎟️ Activities</span><b>₹1,500</b></p>
                </div>
                <Link href="/register" className="mt-5 block rounded-full bg-ink-900 py-3 text-center text-sm font-bold text-white transition hover:bg-brand-700 active:scale-[0.98]">Build mine like this →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destination marquee */}
      <div className="tf-marquee overflow-hidden border-y border-brand-200 bg-white/60 py-3" aria-hidden="true">
        <div className="tf-marquee-track flex w-max gap-10 pr-10 font-mono text-sm font-bold tracking-[0.25em] text-brand-700">
          {[...marquee, ...marquee].map((c, i) => <span key={i} className="flex items-center gap-10">{c}<span className="text-brand-500">✈</span></span>)}
        </div>
      </div>

      {/* Boarding-pass destinations */}
      <section className="tf-reveal mx-auto max-w-7xl px-6 pt-16">
        <h2 className="text-center text-3xl font-bold tracking-tight text-ink-900">Pick a destination, we handle the route</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-ink-500">Seeded starter trips with honest budgets — tap one to start planning.</p>
        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {destinations.map((d, i) => (
            <Link key={d.code} href="/register"
              className="tf-tilt tf-rise group relative min-w-[230px] snap-center overflow-hidden rounded-3xl border border-brand-200 bg-white shadow-card lg:min-w-0"
              style={{ animationDelay: `${i * 90}ms` }}>
              <div className="bg-gradient-to-br from-brand-500 to-brand-900 px-5 pb-8 pt-5 text-white">
                <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-brand-100">BOARDING PASS</p>
                <p className="mt-3 text-3xl font-extrabold">{d.city}</p>
                <p className="font-mono text-sm text-brand-100">→ {d.code}</p>
              </div>
              <span className="tf-stamp absolute right-3 top-16 rounded-md border-2 border-brand-500 px-2 py-0.5 font-mono text-[10px] font-extrabold tracking-widest text-brand-600"
                style={{ animationDelay: `${500 + i * 160}ms` }}>{d.tag.toUpperCase()}</span>
              <div className="tf-perforation mx-4" />
              <div className="flex items-end justify-between px-5 py-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-ink-500">From</p>
                  <p className="text-xl font-extrabold text-ink-900">{d.price}</p>
                </div>
                <div className="tf-barcode h-9 w-16 opacity-70" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Persona interactive demo */}
      <section className="mx-auto max-w-7xl px-6 pt-20">
        <div className="tf-reveal text-center">
          <p className="font-mono text-[11px] font-bold tracking-[0.3em] text-brand-600">TRY IT · TAP A TRAVELLER</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink-900">Same city break, five different days</h2>
          <p className="mx-auto mt-2 max-w-xl text-ink-500">Your travel style reshapes the whole plan — sample day below.</p>
        </div>
        <div className="tf-reveal mt-8 flex flex-wrap justify-center gap-2.5">
          {personas.map((p) => (
            <button key={p.id} onClick={() => setPersona(p)} aria-pressed={persona.id === p.id}
              className={`tf-chip min-h-[48px] rounded-full border px-5 py-2.5 text-sm font-bold ${persona.id === p.id ? "border-brand-500 bg-brand-500 text-white shadow-card" : "border-brand-200 bg-white text-ink-700 hover:border-brand-300"}`}>
              {p.label}
            </button>
          ))}
        </div>
        <div key={persona.id} className="tf-rise mx-auto mt-6 max-w-3xl overflow-hidden rounded-3xl border border-brand-200 bg-white shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-brand-500 to-brand-900 px-6 py-4 text-white">
            <p className="text-lg font-extrabold">{persona.city} · {persona.label}</p>
            <p className="font-mono text-sm font-bold">Budget {persona.budget}</p>
          </div>
          <div className="space-y-1 px-6 py-4">
            {persona.plan.map(([t, title, cost], i) => (
              <div key={title} className="tf-rise flex items-baseline justify-between gap-3 border-b border-dashed border-brand-100 py-3 last:border-0" style={{ animationDelay: `${i * 90}ms` }}>
                <p className="text-sm text-ink-700 sm:text-base"><b className="font-mono text-brand-700">{t}</b>&nbsp;&nbsp;{title}</p>
                <b className="shrink-0 text-ink-900">{cost}</b>
              </div>
            ))}
          </div>
          <p className="bg-brand-50 px-6 py-3 text-center text-xs font-semibold text-ink-500">Sample day — your real plan is priced by the backend engine.</p>
        </div>
      </section>

      {/* Stats band (seeded/honest) */}
      <section className="mx-auto max-w-7xl px-6 pt-16">
        <div className="tf-reveal grid grid-cols-2 gap-4 rounded-3xl border border-brand-200 bg-white px-6 py-8 text-center shadow-card lg:grid-cols-4">
          {[["5","Seeded destinations"],["₹7,000","Lowest starter budget"],["6","Journey stages, end to end"],["3","Recovery ranks per disruption"]].map(([v, l]) => (
            <div key={l}>
              <p className="text-3xl font-extrabold text-brand-700 sm:text-4xl">{v}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-ink-500">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="tf-reveal mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight text-ink-900">How it works</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-ink-500">One journey, from inspiration to home again.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <Card key={s.n} className="relative shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-300">
              <div className="flex items-start justify-between"><span className="text-4xl">{s.icon}</span><span className="text-4xl font-extrabold text-brand-100">{s.n}</span></div>
              <h3 className="mt-2 text-lg font-bold text-ink-900">{s.title}</h3>
              <p className="mt-1 text-sm text-ink-500">{s.text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Disruption demo strip */}
      <section className="tf-reveal bg-ink-900 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white">Built for the worst day of your trip</h2>
          <div className="mx-auto mt-8 max-w-3xl rounded-2xl bg-white/5 p-6 font-mono text-sm leading-7 text-slate-200">
            <p>✈️ Flight delayed by 3 hours</p>
            <p className="text-slate-400">↓ impact analysis</p>
            <p>🔴 Airport transfer → <span className="text-red-300">BROKEN</span> &nbsp; 🟡 Hotel check-in → <span className="text-amber-300">AT RISK</span> &nbsp; 🟢 Dinner → <span className="text-emerald-300">UNAFFECTED</span></p>
            <p className="text-slate-400">↓ AI ranks feasible recovery options</p>
            <div className="mt-2 space-y-2 font-sans">
              {[["Move transfer later","+₹800 · minor impact"],["Replace with express cab","+₹1,500 · no impact"]].map(([label, meta], i) => (
                <button key={label} onClick={() => setRecovery(i)} aria-pressed={recovery === i}
                  className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition active:scale-[0.99] ${recovery === i ? "border-brand-300 bg-brand-500/20 text-white" : "border-white/15 bg-white/5 text-slate-200 hover:border-brand-300/60"}`}>
                  <span>{recovery === i ? "✅" : "○"} {label}</span>
                  <span className="shrink-0 font-mono text-xs text-slate-300">{meta}</span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-slate-400">↓ tap an option → itinerary rebuilt, audit logged</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="tf-reveal mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight text-ink-900">Everything a real tour platform needs</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-300">
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-3 text-lg font-bold text-ink-900">{f.title}</h3>
              <p className="mt-1 text-sm text-ink-500">{f.text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="tf-reveal mx-auto max-w-3xl px-6 pb-16">
        <h2 className="text-center text-3xl font-bold tracking-tight text-ink-900">Before you take off</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-ink-500">Straight answers, no fine print.</p>
        <div className="mt-8 space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className={`overflow-hidden rounded-2xl border bg-white shadow-card transition ${openFaq === i ? "tf-faq-open border-brand-300" : "border-brand-200"}`}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-ink-900 active:bg-brand-50">
                {f.q}
                <span className="tf-faq-chev shrink-0 text-brand-600">⌄</span>
              </button>
              <div className="tf-faq-body"><div>
                <p className="px-5 pb-5 text-sm leading-6 text-ink-500">{f.a}</p>
              </div></div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="tf-reveal mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl bg-gradient-to-r from-brand-500 to-brand-900 shadow-card px-8 py-14 text-center">
          <h2 className="text-3xl font-bold text-white">Your next trip starts here</h2>
          <p className="mx-auto mt-2 max-w-md text-brand-100">Create an account, plan a trip in minutes, and travel with a safety net.</p>
          <div className="mt-6 flex justify-center gap-4">
            <Link href="/register">
              <button className="rounded-full bg-white px-8 py-3.5 text-base font-semibold text-brand-700 shadow hover:bg-brand-50">Create account</button>
            </Link>
            <Link href="/login">
              <button className="rounded-full border border-white/40 px-8 py-3.5 text-base font-semibold text-white hover:bg-white/10">Log in</button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-ink-900 text-brand-100">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-3">
          <div>
            <Logo size={48} dark />
            <p className="mt-2 max-w-xs text-sm leading-6">Personalized dynamic tour planning &amp; tour operations — trips that adapt when plans break.</p>
          </div>
          <div className="text-sm">
            <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-brand-300">TRAVEL</p>
            <ul className="mt-3 space-y-2">
              <li><Link href="/register" className="hover:text-white hover:underline">Plan a trip</Link></li>
              <li><Link href="/login" className="hover:text-white hover:underline">My dashboard</Link></li>
              <li><Link href="/register" className="hover:text-white hover:underline">Seeded destinations</Link></li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-brand-300">OPERATE</p>
            <ul className="mt-3 space-y-2">
              <li><Link href="/operator" className="hover:text-white hover:underline">Operator console</Link></li>
              <li><Link href="/login" className="hover:text-white hover:underline">Log in</Link></li>
              <li><Link href="/register" className="hover:text-white hover:underline">Create account</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center font-mono text-[11px] tracking-[0.25em]">HOME ✈ ANYWHERE · TOURFLOW AI</div>
      </footer>
    </div>
  );
}
