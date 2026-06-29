import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Reveal from "../components/Reveal";
import Faq from "../components/Faq";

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
  {
    code: "05",
    title: "Security & Audits",
    desc: "Smart-contract audits, model risk assessments, and infrastructure hardening before you ship to production.",
  },
  {
    code: "06",
    title: "Managed Infrastructure",
    desc: "We deploy, monitor, and scale your AI and blockchain systems so your team can focus on the product.",
  },
];

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "12", label: "Industry Partners" },
  { value: "100%", label: "Pakistan-Built" },
  { value: "24/7", label: "Systems Uptime" },
];

const process = [
  {
    step: "01",
    title: "Discover",
    desc: "We map your problem space, constraints, and data — then decide whether AI, blockchain, or both actually solve it.",
  },
  {
    step: "02",
    title: "Design",
    desc: "Architecture, model selection, and system design happen on paper before a single line of production code is written.",
  },
  {
    step: "03",
    title: "Build",
    desc: "Agile sprints with weekly demos. You see working software early, not a reveal at the very end.",
  },
  {
    step: "04",
    title: "Ship & Scale",
    desc: "We deploy to production, instrument for monitoring, and stay on to scale infrastructure as your usage grows.",
  },
];

const work = [
  {
    tag: "FinTech · AI",
    title: "Fraud Detection Engine",
    desc: "Real-time transaction scoring model deployed across a national payments network, cutting fraud losses by 38%.",
  },
  {
    tag: "Logistics · Blockchain",
    title: "Supply Chain Ledger",
    desc: "Tamper-proof tracking for cross-border shipments, replacing paper trails with verifiable on-chain records.",
  },
  {
    tag: "Healthcare · AI",
    title: "Diagnostic Assist Platform",
    desc: "Computer-vision pipeline supporting radiologists across three hospital networks with sub-second inference.",
  },
  {
    tag: "GovTech · Blockchain",
    title: "Land Records Registry",
    desc: "Decentralized identity and land-title verification system piloted with a provincial government department.",
  },
];

const testimonials = [
  {
    quote:
      "PAIB didn't just deliver a model — they delivered a system we could actually trust in production, with the monitoring to prove it.",
    name: "Ayesha Raza",
    role: "CTO, a fintech payments platform",
  },
  {
    quote:
      "Their blockchain audit caught issues two other firms missed. That alone justified the engagement.",
    name: "Bilal Ahmed",
    role: "Founder, a logistics startup",
  },
  {
    quote:
      "Working with PAIB felt like adding senior engineers to our team, not hiring an outside vendor.",
    name: "Hina Sheikh",
    role: "Head of Product, a healthtech company",
  },
];

const techStack = [
  "PyTorch",
  "TensorFlow",
  "Solidity",
  "Rust",
  "LangChain",
  "Kubernetes",
  "Polygon",
  "Hyperledger",
  "PostgreSQL",
  "Next.js",
];

export default function Home() {
  return (
    <main
      id="top"
      className="relative min-h-screen overflow-x-hidden bg-[#05070a] text-slate-100"
    >
      {/* ---------- BACKGROUND LAYERS ---------- */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(16,185,129,0.18),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_80%,rgba(56,189,248,0.12),transparent_60%)]" />

        <svg
          className="absolute inset-0 h-full w-full opacity-[0.18]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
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

        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-transparent to-[#05070a]/40" />
      </div>

      <Navbar />

      {/* ---------- HERO ---------- */}
      <section className="relative z-10 flex flex-col items-center px-6 pt-32 pb-24 text-center sm:px-10 lg:pt-40 lg:pb-32">
        <Reveal>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/50 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-emerald-300 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Built in Pakistan · Engineered for the Future
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Intelligence meets
            <span className="block bg-gradient-to-r from-emerald-300 via-teal-200 to-sky-300 bg-clip-text text-transparent">
              decentralized trust.
            </span>
          </h1>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-7 max-w-2xl text-balance text-base leading-relaxed text-slate-400 sm:text-lg lg:text-xl">
            PAIB is Pakistan&apos;s artificial intelligence &amp; blockchain
            studio — designing intelligent systems and secure decentralized
            infrastructure for the institutions shaping tomorrow.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
            <a
              href="#contact"
              className="w-full rounded-full bg-emerald-400 px-7 py-3.5 text-center text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 sm:w-auto"
            >
              Start a Project
            </a>
            <a
              href="#services"
              className="w-full rounded-full border border-slate-600/70 px-7 py-3.5 text-center text-sm font-semibold text-slate-200 transition hover:border-slate-400 hover:text-white sm:w-auto"
            >
              Explore Services →
            </a>
          </div>
        </Reveal>

        {/* trust marquee */}
        <Reveal delay={400} className="mt-16 w-full max-w-3xl">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-slate-600">
            Trusted technology, proven foundations
          </p>
          <div className="relative overflow-hidden">
            <div className="flex w-max animate-[scroll_28s_linear_infinite] gap-10 opacity-70">
              {[...techStack, ...techStack].map((t, i) => (
                <span
                  key={`${t}-${i}`}
                  className="whitespace-nowrap font-mono text-sm text-slate-500"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------- STATS ---------- */}
      <Reveal className="relative z-10 px-6 sm:px-10">
        <section
          id="stats"
          className="mx-auto grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-900/30 backdrop-blur-sm lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-1 border-slate-800/70 px-4 py-8 text-center [&:nth-child(-n+3)]:border-r lg:[&:not(:last-child)]:border-r"
            >
              <span className="font-mono text-2xl font-semibold text-emerald-300 sm:text-3xl">
                {s.value}
              </span>
              <span className="text-xs uppercase tracking-wider text-slate-500">
                {s.label}
              </span>
            </div>
          ))}
        </section>
      </Reveal>

      {/* ---------- SERVICES ---------- */}
      <section
        id="services"
        className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:py-32"
      >
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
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
        </Reveal>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-800/70 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.code} delay={i * 60}>
              <div className="group relative h-full bg-[#070a0e] p-7 transition hover:bg-slate-900/60 sm:p-8">
                <span className="font-mono text-xs text-slate-600">
                  {s.code}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-white sm:text-xl">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {s.desc}
                </p>
                <div className="mt-6 h-px w-10 bg-emerald-400/40 transition-all group-hover:w-16" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- PROCESS ---------- */}
      <section
        id="process"
        className="relative z-10 mx-auto max-w-6xl px-6 py-10 sm:px-10 lg:py-16"
      >
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
            How We Work
          </span>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold text-white sm:text-4xl">
            A clear path from idea to production.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 80}>
              <div className="relative pl-1">
                <span className="font-mono text-4xl font-semibold text-slate-800">
                  {p.step}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {p.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- WORK SHOWCASE ---------- */}
      <section
        id="work"
        className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:py-32"
      >
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                Selected Work
              </span>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Systems in Production
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-500">
              A sample of the AI and blockchain systems we&apos;ve shipped
              for clients across Pakistan and beyond.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {work.map((w, i) => (
            <Reveal key={w.title} delay={i * 80}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-800/70 bg-gradient-to-br from-slate-900/60 to-slate-900/10 p-8 transition hover:border-emerald-400/30">
                <span className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                  {w.tag}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {w.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {w.desc}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition group-hover:text-emerald-300">
                  View case study
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- ABOUT / MISSION ---------- */}
      <section
        id="about"
        className="relative z-10 mx-auto max-w-5xl px-6 py-10 sm:px-10"
      >
        <Reveal>
          <div className="rounded-2xl border border-slate-800/70 bg-gradient-to-br from-slate-900/60 to-slate-900/10 p-8 backdrop-blur-sm sm:p-14">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
              Our Mission
            </span>
            <h2 className="mt-4 max-w-2xl text-2xl font-semibold leading-snug text-white sm:text-3xl">
              To position Pakistan at the frontier of AI and blockchain
              innovation — one resilient system at a time.
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              We partner with startups, enterprises, and public institutions
              to translate emerging technology into dependable, audited, and
              scalable infrastructure — built locally, trusted globally.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:py-32">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            What Clients Say
          </span>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold text-white sm:text-4xl">
            Trusted by teams who can&apos;t afford to get it wrong.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-slate-800/70 bg-slate-900/30 p-7 backdrop-blur-sm">
                <blockquote className="text-sm leading-relaxed text-slate-300">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-slate-800/70 pt-4">
                  <span className="block text-sm font-medium text-white">
                    {t.name}
                  </span>
                  <span className="block text-xs text-slate-500">
                    {t.role}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section
        id="faq"
        className="relative z-10 mx-auto max-w-3xl px-6 py-10 sm:px-10 lg:py-16"
      >
        <Reveal>
          <div className="mb-10 text-center">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-sky-300">
              Frequently Asked
            </span>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Questions, answered.
            </h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <Faq />
        </Reveal>
      </section>

      {/* ---------- FINAL CTA ---------- */}
      <section className="relative z-10 mx-auto max-w-5xl px-6 py-16 sm:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/10 via-slate-900/40 to-sky-400/10 px-6 py-14 text-center sm:px-14">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Ready to build something that lasts?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Tell us about your project and we&apos;ll get back to you
              within one business day with next steps.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-block rounded-full bg-emerald-400 px-8 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              Book a Free Consultation
            </a>
          </div>
        </Reveal>
      </section>

      {/* ---------- CONTACT / FOOTER ---------- */}
      <footer
        id="contact"
        className="relative z-10 mt-10 border-t border-slate-800/70 px-6 py-14 sm:px-10"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-10 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-2xl font-semibold text-white">
                Let&apos;s build what&apos;s next.
              </h3>
              <p className="mt-2 max-w-md text-sm text-slate-500">
                Reach out to discuss AI systems, blockchain infrastructure, or
                a custom partnership with PAIB.
              </p>
              <a
                href="mailto:hello@paib.com.pk"
                className="mt-5 inline-block rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                hello@paib.com.pk
              </a>
            </div>

            <div className="flex gap-8 text-sm">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-slate-600">
                  Company
                </span>
                <a href="#about" className="text-slate-400 hover:text-emerald-300">
                  About
                </a>
                <a href="#work" className="text-slate-400 hover:text-emerald-300">
                  Work
                </a>
                <a href="#faq" className="text-slate-400 hover:text-emerald-300">
                  FAQ
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-widest text-slate-600">
                  Connect
                </span>
                <a
                  href="https://linkedin.com"
                  className="text-slate-400 hover:text-emerald-300"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com"
                  className="text-slate-400 hover:text-emerald-300"
                >
                  GitHub
                </a>
                <a
                  href="https://twitter.com"
                  className="text-slate-400 hover:text-emerald-300"
                >
                  Twitter / X
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-800/70 pt-6 text-xs text-slate-600 sm:flex-row sm:items-center">
            <span>
              PAIB © {new Date().getFullYear()} — Pakistan Artificial
              Intelligence &amp; Blockchain
            </span>
            <span className="font-mono">Karachi · Lahore · Islamabad</span>
          </div>
        </div>
      </footer>
    </main>
  );
}