"use client";
import Link from "next/link";
import { Button, GhostButton, Card, Badge } from "@/components/ui";

const steps = [
  { n: "01", title: "Discover", text: "Tell us where you want to go and what you love — history, food, adventure, slow mornings." },
  { n: "02", title: "Personalize", text: "AI recommends experiences matched to your budget, pace, and travel style." },
  { n: "03", title: "Plan", text: "Build a day-by-day itinerary with flights, stays, activities, and transfers." },
  { n: "04", title: "Price", text: "See a transparent cost breakdown — base, extras, discounts — before you commit." },
  { n: "05", title: "Book", text: "Confirm your trip and keep every booking in one place." },
  { n: "06", title: "Adapt", text: "Flight delayed? The engine analyzes impact and offers ranked recovery options instantly." },
];

const destinations = [
  { city: "Paris", code: "CDG", price: "₹12,000", tag: "Culture", rot: "-2deg" },
  { city: "Kyoto", code: "KIX", price: "₹10,000", tag: "Foodie", rot: "1.5deg" },
  { city: "Bali", code: "DPS", price: "₹7,000", tag: "Relaxed", rot: "-1deg" },
  { city: "Rome", code: "FCO", price: "₹11,000", tag: "History", rot: "2deg" },
  { city: "Dubai", code: "DXB", price: "₹15,000", tag: "Explorer", rot: "-1.5deg" },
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

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Nav */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-ink-900">
          TourFlow <span className="text-brand-600">AI</span>
        </Link>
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
          <Badge value="HACKATHON PS ID 7" />
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-ink-900 sm:text-6xl">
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
        </div>
      </section>

      {/* Destination marquee */}
      <div className="tf-marquee overflow-hidden border-y border-brand-200 bg-white/60 py-3" aria-hidden="true">
        <div className="tf-marquee-track flex w-max gap-10 pr-10 font-mono text-sm font-bold tracking-[0.25em] text-brand-700">
          {[...marquee, ...marquee].map((c, i) => <span key={i} className="flex items-center gap-10">{c}<span className="text-brand-500">✈</span></span>)}
        </div>
      </div>

      {/* Boarding-pass destinations */}
      <section className="mx-auto max-w-7xl px-6 pt-16">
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

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-center text-3xl font-bold tracking-tight text-ink-900">How it works</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-ink-500">One journey, from inspiration to home again.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <Card key={s.n} className="relative shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand-300">
              <span className="text-4xl font-extrabold text-brand-100">{s.n}</span>
              <h3 className="mt-2 text-lg font-bold text-ink-900">{s.title}</h3>
              <p className="mt-1 text-sm text-ink-500">{s.text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Disruption demo strip */}
      <section className="bg-ink-900 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-white">Built for the worst day of your trip</h2>
          <div className="mx-auto mt-8 max-w-3xl rounded-2xl bg-white/5 p-6 font-mono text-sm leading-7 text-slate-200">
            <p>✈️ Flight delayed by 3 hours</p>
            <p className="text-slate-400">↓ impact analysis</p>
            <p>🔴 Airport transfer → <span className="text-red-300">BROKEN</span> &nbsp; 🟡 Hotel check-in → <span className="text-amber-300">AT RISK</span> &nbsp; 🟢 Dinner → <span className="text-emerald-300">UNAFFECTED</span></p>
            <p className="text-slate-400">↓ AI ranks feasible recovery options</p>
            <p>✅ Move transfer later <span className="text-slate-400">(+₹800 · minor impact)</span></p>
            <p>✅ Replace with express cab <span className="text-slate-400">(+₹1,500 · no impact)</span></p>
            <p className="text-slate-400">↓ one tap → itinerary rebuilt, audit logged</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-16">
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

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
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

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-ink-500">
        TourFlow AI — personalized dynamic tour planning &amp; tour operations platform.
      </footer>
    </div>
  );
}
