import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PAIB — Pakistan Artificial Intelligence & Blockchain",
  description:
    "PAIB builds intelligent, decentralized infrastructure for Pakistan's digital future — combining cutting-edge AI with secure blockchain systems.",
};

const services = [
  {
    code: "01",
    title: "AI Systems",
    desc: "Custom machine learning models, LLM integrations, and intelligent automation pipelines built for real-world scale.",
  },
  {
    code: "02",
    title: "Blockchain Infrastructure",
    desc: "Secure smart contracts, decentralized applications, and on-chain data systems engineered for trust.",
  },
  {
    code: "03",
    title: "Data Intelligence",
    desc: "Predictive analytics and data engineering that turn raw information into decisive business advantage.",
  },
  {
    code: "04",
    title: "Consulting & R&D",
    desc: "Strategic guidance for enterprises and government bodies entering the AI and Web3 landscape.",
  },
];

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "12", label: "Industry Partners" },
  { value: "100%", label: "Pakistan-Built" },
  { value: "24/7", label: "Systems Uptime" },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#05070a] text-slate-100">
      {/* ---------- BACKGROUND LAYERS ---------- */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {/* base radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(16,185,129,0.18),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_80%,rgba(56,189,248,0.12),transparent_60%)]" />

        {/* circuit / blockchain grid pattern */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.18]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="56"
              height="56"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 0H56V56"
                fill="none"
                stroke="rgba(148,163,184,0.5)"
                strokeWidth="0.5"
              />
              <circle cx="0" cy="0" r="1.4" fill="rgba(52,211,153,0.6)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* connecting "node" lines, blockchain-style */}
        <svg
          className="absolute inset-0 h-full w-full opacity-30"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g stroke="rgba(45,212,191,0.5)" strokeWidth="1">
            <line x1="120" y1="140" x2="420" y2="260" />
            <line x1="420" y1="260" x2="760" y2="120" />
            <line x1="760" y1="120" x2="1080" y2="240" />
            <line x1="1080" y1="240" x2="1340" y2="100" />
            <line x1="200" y1="640" x2="540" y2="760" />
            <line x1="540" y1="760" x2="900" y2="660" />
            <line x1="900" y1="660" x2="1240" y2="780" />
            <line x1="420" y1="260" x2="540" y2="760" />
            <line x1="760" y1="120" x2="900" y2="660" />
          </g>
          <g fill="#34d399">
            <circle cx="120" cy="140" r="4" />
            <circle cx="420" cy="260" r="4" />
            <circle cx="760" cy="120" r="4" />
            <circle cx="1080" cy="240" r="4" />
            <circle cx="1340" cy="100" r="4" />
            <circle cx="200" cy="640" r="4" />
            <circle cx="540" cy="760" r="4" />
            <circle cx="900" cy="660" r="4" />
            <circle cx="1240" cy="780" r="4" />
          </g>
        </svg>

        {/* grain / noise overlay for texture */}
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* bottom fade to keep content readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-[#05070a]/40" />
      </div>

      {/* ---------- NAVBAR ---------- */}
      <header className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10 lg:px-16">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-md border border-emerald-400/30 bg-emerald-400/10">
            <span className="font-mono text-sm font-semibold text-emerald-300">
              P
            </span>
          </div>
          <span className="font-mono text-sm font-medium tracking-widest text-slate-300">
            PAIB
          </span>
        </div>

        <nav className="hidden items-center gap-9 text-sm text-slate-300 md:flex">
          <a href="#services" className="transition hover:text-emerald-300">
            Services
          </a>
          <a href="#about" className="transition hover:text-emerald-300">
            About
          </a>
          <a href="#stats" className="transition hover:text-emerald-300">
            Impact
          </a>
          <a href="#contact" className="transition hover:text-emerald-300">
            Contact
          </a>
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-emerald-400/40 bg-emerald-400/5 px-5 py-2 text-sm font-medium text-emerald-200 transition hover:bg-emerald-400/15"
        >
          Get in Touch
        </a>
      </header>

      {/* ---------- HERO ---------- */}
      <section className="relative z-10 flex flex-col items-center px-6 pt-20 pb-28 text-center sm:px-10 lg:pt-28">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/50 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-emerald-300 backdrop-blur-sm">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Built in Pakistan · Engineered for the Future
        </div>

        <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Intelligence meets
          <span className="block bg-gradient-to-r from-emerald-300 via-teal-200 to-sky-300 bg-clip-text text-transparent">
            decentralized trust.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-balance text-lg leading-relaxed text-slate-400 sm:text-xl">
          PAIB is Pakistan&apos;s artificial intelligence &amp; blockchain
          studio — designing intelligent systems and secure decentralized
          infrastructure for the institutions shaping tomorrow.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="group relative overflow-hidden rounded-full bg-emerald-400 px-7 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Start a Project
          </a>
          <a
            href="#services"
            className="rounded-full border border-slate-600/70 px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-400 hover:text-white"
          >
            Explore Services →
          </a>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <section
        id="stats"
        className="relative z-10 mx-auto grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-900/30 px-6 backdrop-blur-sm sm:px-10 lg:grid-cols-4"
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center gap-1 border-slate-800/70 px-4 py-8 text-center [&:not(:last-child)]:border-r"
          >
            <span className="font-mono text-3xl font-semibold text-emerald-300">
              {s.value}
            </span>
            <span className="text-xs uppercase tracking-wider text-slate-500">
              {s.label}
            </span>
          </div>
        ))}
      </section>

      {/* ---------- SERVICES ---------- */}
      <section
        id="services"
        className="relative z-10 mx-auto max-w-6xl px-6 py-28 sm:px-10"
      >
        <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              What We Build
            </span>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Core Capabilities
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-500">
            From neural networks to distributed ledgers — we design systems
            that are intelligent by default and trustworthy by design.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-800/70 sm:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.code}
              className="group relative bg-[#070a0e] p-8 transition hover:bg-slate-900/60 sm:p-10"
            >
              <span className="font-mono text-xs text-slate-600">
                {s.code}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {s.desc}
              </p>
              <div className="mt-6 h-px w-10 bg-emerald-400/40 transition-all group-hover:w-16" />
            </div>
          ))}
        </div>
      </section>

      {/* ---------- ABOUT / CTA STRIP ---------- */}
      <section
        id="about"
        className="relative z-10 mx-auto max-w-5xl px-6 py-10 sm:px-10"
      >
        <div className="rounded-2xl border border-slate-800/70 bg-gradient-to-br from-slate-900/60 to-slate-900/10 p-10 backdrop-blur-sm sm:p-14">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
            Our Mission
          </span>
          <h2 className="mt-4 max-w-2xl text-2xl font-semibold leading-snug text-white sm:text-3xl">
            To position Pakistan at the frontier of AI and blockchain
            innovation — one resilient system at a time.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            We partner with startups, enterprises, and public institutions to
            translate emerging technology into dependable, audited, and
            scalable infrastructure — built locally, trusted globally.
          </p>
        </div>
      </section>

      {/* ---------- CONTACT / FOOTER ---------- */}
      <footer
        id="contact"
        className="relative z-10 mt-10 border-t border-slate-800/70 px-6 py-14 sm:px-10"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 sm:flex-row sm:items-end">
          <div>
            <h3 className="text-2xl font-semibold text-white">
              Let&apos;s build what&apos;s next.
            </h3>
            <p className="mt-2 max-w-md text-sm text-slate-500">
              Reach out to discuss AI systems, blockchain infrastructure, or a
              custom partnership with PAIB.
            </p>
            <a
              href="mailto:hello@paib.com.pk"
              className="mt-5 inline-block rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              hello@paib.com.pk
            </a>
          </div>

          <div className="flex flex-col gap-1 text-sm text-slate-500">
            <span className="font-mono text-xs uppercase tracking-widest text-slate-600">
              PAIB © {new Date().getFullYear()}
            </span>
            <span>Pakistan Artificial Intelligence &amp; Blockchain</span>
          </div>
        </div>
      </footer>
    </main>
  );
}