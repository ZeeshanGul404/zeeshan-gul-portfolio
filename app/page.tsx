import Reveal from "@/components/Reveal";

const GITHUB = "https://github.com/ZeeshanGul404";
const EMAIL = "zeeshangul.work@gmail.com";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { value: "7", label: "Live projects" },
  { value: "5", label: "Next.js apps" },
  { value: "225+", label: "GitHub contributions" },
];

const skillGroups: { title: string; blurb: string; skills: string[] }[] = [
  {
    title: "Frontend",
    blurb: "Interfaces that are fast, responsive and clean.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend & Tools",
    blurb: "Data, deploys and the workflow behind the UI.",
    skills: ["Supabase", "Neon / PostgreSQL", "REST APIs", "Git & GitHub", "Vercel", "Linux"],
  },
  {
    title: "Exploring",
    blurb: "Where I'm heading next, one project at a time.",
    skills: ["Cybersecurity", "Ethical Hacking", "AI"],
  },
];

const projects = [
  {
    name: "Shop Inventory & Billing System",
    tagline: "A real business system for small Pakistani shops",
    description:
      "Stock management, billing with printable receipts, udhaar khata (customer credit), sales history and reports: with Admin and Cashier roles, connected to a live Supabase database and tested end to end.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    live: "https://shop-inventory-billing-system.vercel.app",
    repo: "https://github.com/ZeeshanGul404/shop-inventory-billing-system",
    accent: "from-emerald-400/25 via-teal-400/10 to-transparent",
    glyph: "▦",
  },
  {
    name: "Attendance Dashboard",
    tagline: "Daily attendance with a Neon Postgres database",
    description:
      "Mark daily attendance (Present, Absent, Late, Leave), manage student records, see monthly reports with CSV export, and catch low-attendance students below 75%: saved in a live Neon PostgreSQL database, with Asia/Karachi dates handled correctly.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Neon", "PostgreSQL"],
    live: "https://attendance-dashboard-livid.vercel.app",
    repo: "https://github.com/ZeeshanGul404/attendance-dashboard",
    accent: "from-cyan-400/25 via-emerald-400/10 to-transparent",
    glyph: "✓",
  },
  {
    name: "RateCheck PK",
    tagline: "Live USD, crypto & gold rates in PKR",
    description:
      "A currency converter with live rate cards, 7/30-day charts and price alerts: including gold per tola, the way Pakistan actually checks it. Rates are fetched and cached server-side, so visitors never hit API limits.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    live: "https://ratecheck-pk-smoky.vercel.app",
    repo: "https://github.com/ZeeshanGul404/ratecheck-pk",
    accent: "from-teal-400/25 via-emerald-400/10 to-transparent",
    glyph: "₨",
  },
  {
    name: "WebSec Checker",
    tagline: "Website security scanner with a 0–100 score",
    description:
      "Enter any website and get its HTTPS and security-header grade (A–F) with plain-language fixes. The server-side scanner is SSRF-protected, re-validates every redirect, and rate-limits abuse.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Web Security"],
    live: "https://website-security-checker-dun.vercel.app",
    repo: "https://github.com/ZeeshanGul404/website-security-checker",
    accent: "from-emerald-400/25 via-cyan-400/10 to-transparent",
    glyph: "⛨",
  },
  {
    name: "PhishGuard",
    tagline: "Phishing link checker + awareness quiz",
    description:
      "Paste a suspicious link and get a risk score with the red flags explained: brand impersonation, fake domains, bait words: without ever visiting the link. Includes a five-question awareness quiz.",
    tech: ["JavaScript", "HTML", "CSS", "Security Awareness"],
    live: "https://zeeshangul404.github.io/phishing-link-checker/",
    repo: "https://github.com/ZeeshanGul404/phishing-link-checker",
    accent: "from-teal-400/25 via-emerald-400/10 to-transparent",
    glyph: "◎",
  },
  {
    name: "StudyBuddy PK",
    tagline: "Notes to summary, flashcards and MCQ quiz",
    description:
      "Paste chapter notes and get a summary, key points, flashcards and an MCQ quiz, with an English/Urdu toggle and an exam countdown with a revision plan. Built for Cosmo Hacks 2026 and submitted on Devpost.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Hackathon"],
    live: "https://studybuddy-pk.vercel.app",
    repo: "https://github.com/ZeeshanGul404/studybuddy-pk",
    accent: "from-amber-400/25 via-emerald-400/10 to-transparent",
    glyph: "✎",
  },
  {
    name: "GitHub Profile Analyzer",
    tagline: "Any GitHub profile, in a clean dashboard",
    description:
      "Search any GitHub username and see profile stats, top languages with percentage bars and top repositories by stars, powered by the GitHub REST API with friendly rate-limit handling.",
    tech: ["HTML", "CSS", "JavaScript", "GitHub REST API"],
    live: "https://zeeshangul404.github.io/github-profile-analyzer/",
    repo: "https://github.com/ZeeshanGul404/github-profile-analyzer",
    accent: "from-sky-400/25 via-cyan-400/10 to-transparent",
    glyph: "◎",
  },
];


const education = [
  {
    title: "Intermediate, Computer Science",
    detail: "Gulshan College",
    status: "Completed",
    note: "Completed Intermediate in Computer Science at Gulshan College.",
  },
  {
    title: "Saylani Mass IT Training",
    detail: "Web Development Course",
    status: "Ongoing",
    note: "Front-end fundamentals: HTML, CSS, JavaScript: and building real projects as part of a structured, hands-on curriculum.",
  },
  {
    title: "Matriculation",
    detail: "Completed",
    status: "Completed",
    note: "Successfully completed matriculation education.",
  },
  {
    title: "Self-Directed Learning",
    detail: "Ongoing",
    status: "Ongoing",
    note: "Practicing daily through shipped projects, exploring cybersecurity and AI, and studying computer science fundamentals alongside coursework.",
  },
];

function SectionHeading({
  index,
  eyebrow,
  title,
  id,
}: {
  index: string;
  eyebrow: string;
  title: string;
  id: string;
}) {
  return (
    <div className="reveal mb-10 sm:mb-14">
      <p className="font-mono text-xs tracking-[0.28em] text-emerald-300/90 uppercase">
        {index}: {eyebrow}
      </p>
      <h2 id={id} className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <div
        aria-hidden="true"
        className="mt-5 h-px w-24 bg-gradient-to-r from-emerald-400 to-transparent"
      />
    </div>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div className="bg-scene min-h-screen">
      <Reveal />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-emerald-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-emerald-950"
      >
        Skip to content
      </a>

      {/* ---------- Nav ---------- */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#050a14]/78 backdrop-blur-xl">
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
        >
          <a href="#top" className="flex items-center gap-3" aria-label="Zeeshan Gul: home">
            <span
              aria-hidden="true"
              className="grid h-9 w-9 place-items-center rounded-xl border border-emerald-400/40 bg-emerald-400/10 font-mono text-base font-bold text-emerald-300"
            >
              Z
            </span>
            <span className="text-base font-semibold tracking-tight text-white">
              Zeeshan Gul
            </span>
          </a>

          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-slate-300 transition-colors hover:text-emerald-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-400/20 hover:text-white"
          >
            GitHub ↗
          </a>
        </nav>
        {/* Mobile nav row */}
        <ul
          aria-label="Sections"
          className="flex items-center justify-center gap-5 overflow-x-auto px-5 pb-3 md:hidden"
        >
          {navLinks.map((link) => (
            <li key={link.href} className="shrink-0">
              <a href={link.href} className="text-[13px] text-slate-300 hover:text-emerald-300">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section id="top" className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
          <div aria-hidden="true" className="bg-grid absolute inset-0" />
          <div
            aria-hidden="true"
            className="floaty absolute top-28 right-[8%] hidden h-56 w-56 rounded-full bg-emerald-400/12 blur-3xl lg:block"
          />
          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <p className="reveal inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-4 py-1.5 text-[13px] font-medium text-emerald-200">
              <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
              Pakistan · Open to web development opportunities
            </p>

            <h1
              className="reveal mt-7 max-w-3xl text-[2.65rem] leading-[1.04] font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
              style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
            >
              Hi, I&apos;m Zeeshan Gul.
              <span className="text-gradient block">Frontend Developer</span>
            </h1>

            <p
              className="reveal mt-6 font-mono text-sm tracking-wide text-emerald-200/90 sm:text-base"
              style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            >
              React • Next.js • TypeScript
              <span className="text-slate-400"> | </span>
              Exploring Cybersecurity &amp; AI
            </p>

            <p
              className="reveal mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
              style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
            >
              I build and ship real web apps, not just practice projects. Seven of
              them are finished and live right now: a shop billing system, an
              attendance dashboard, a PKR rates tracker, a study tool, a GitHub
              profile analyzer, and two cybersecurity tools. Clean code, public on
              GitHub, tested on the live version.
            </p>

            <div
              className="reveal mt-9 flex flex-wrap items-center gap-3.5"
              style={{ "--reveal-delay": "320ms" } as React.CSSProperties}
            >
              <a
                href="#projects"
                className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-bold text-emerald-950 shadow-[0_12px_34px_-10px_rgba(52,211,153,0.65)] transition hover:bg-emerald-300"
              >
                View Projects
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/40 hover:text-emerald-200"
              >
                GitHub ↗
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="glass rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/40 hover:text-emerald-200"
              >
                Email me
              </a>
            </div>

            <dl
              className="reveal mt-14 grid max-w-xl grid-cols-3 gap-4 sm:gap-6"
              style={{ "--reveal-delay": "400ms" } as React.CSSProperties}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="glass rounded-2xl px-4 py-4 sm:px-5">
                  <dt className="order-2 mt-1 block text-[12px] leading-snug text-slate-400 sm:text-[13px]">
                    {stat.label}
                  </dt>
                  <dd className="order-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- About ---------- */}
        <section id="about" aria-labelledby="about-heading" className="relative py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading index="01" eyebrow="About" title="About Me" id="about-heading" />
            <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              <div className="reveal space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                <p>
                  I&apos;m a frontend developer from Pakistan who enjoys turning
                  ideas into working interfaces: and then actually shipping them.
                  My main stack is{" "}
                  <strong className="font-semibold text-white">
                    React, Next.js, TypeScript and Tailwind CSS
                  </strong>
                  , with Supabase and Neon PostgreSQL when a project needs a
                  real database. I care
                  about clean code, clear layouts, and understanding the{" "}
                  <em>why</em> behind how the web works, not just the <em>how</em>.
                </p>
                <p>
                  Alongside web development, I&apos;m exploring{" "}
                  <strong className="font-semibold text-white">
                    cybersecurity and AI
                  </strong>
                  . That mix shows in my work: PhishGuard helps people spot
                  phishing links, and WebSec Checker grades a website&apos;s
                  security headers. I build in public on GitHub: every project
                  below is live, so you can click and try it yourself.
                </p>
              </div>

              <div
                className="reveal glass card-hover rounded-3xl p-6 sm:p-7"
                style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
              >
                <h3 className="font-mono text-xs tracking-[0.28em] text-emerald-300 uppercase">
                  Quick facts
                </h3>
                <ul className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate-300">
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-0.5 text-emerald-400">▸</span>
                    Based in Pakistan, building for real local problems: shops,
                    PKR rates, udhaar khata.
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-0.5 text-emerald-400">▸</span>
                    7 finished projects, all live on GitHub.
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-0.5 text-emerald-400">▸</span>
                    Web development + cybersecurity + AI: one direction, three
                    strengths.
                  </li>
                  <li className="flex gap-3">
                    <span aria-hidden="true" className="mt-0.5 text-emerald-400">▸</span>
                    Currently learning through the Saylani Mass IT Training web
                    development course and self-directed practice.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Skills ---------- */}
        <section id="skills" aria-labelledby="skills-heading" className="relative py-20 sm:py-24">
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 h-px w-[min(72rem,90%)] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading index="02" eyebrow="Skills" title="What I Work With" id="skills-heading" />
            <div className="grid gap-5 md:grid-cols-3">
              {skillGroups.map((group, i) => (
                <article
                  key={group.title}
                  className="reveal glass card-hover rounded-3xl p-6 sm:p-7"
                  style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties}
                >
                  <h3 className="text-lg font-bold tracking-tight text-white">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {group.blurb}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 text-[13px] font-medium text-emerald-100"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Projects ---------- */}
        <section id="projects" aria-labelledby="projects-heading" className="relative py-20 sm:py-24">
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 h-px w-[min(72rem,90%)] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading index="03" eyebrow="Projects" title="Finished & Live" id="projects-heading" />
            <div className="grid gap-6 lg:grid-cols-2">
              {projects.map((project, i) => (
                <article
                  key={project.name}
                  className="reveal glass card-hover group relative overflow-hidden rounded-3xl p-6 sm:p-8"
                  style={{ "--reveal-delay": `${(i % 2) * 110}ms` } as React.CSSProperties}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b ${project.accent} opacity-70`}
                  />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        aria-hidden="true"
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-emerald-400/30 bg-[#050a14]/60 text-xl text-emerald-300"
                      >
                        {project.glyph}
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-mono text-sm font-bold text-slate-500"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-6 text-[1.35rem] leading-snug font-bold tracking-tight text-white sm:text-2xl">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 font-medium text-emerald-300">{project.tagline}</p>
                    <p className="mt-3.5 text-[15px] leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    <ul
                      className="mt-5 flex flex-wrap gap-2"
                      aria-label={`${project.name} technologies`}
                    >
                      {project.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full bg-white/[0.06] px-3 py-1 font-mono text-[12px] text-slate-200"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live demo (opens in a new tab)`}
                        className="rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-bold text-emerald-950 transition hover:bg-emerald-300"
                      >
                        Live Demo ↗
                      </a>
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
                        className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-emerald-400/45 hover:text-emerald-200"
                      >
                        GitHub Repo
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="reveal mt-10 text-center text-[15px] text-slate-400">
              More experiments and practice builds on{" "}
              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-300 underline decoration-emerald-400/40 underline-offset-4 transition hover:text-emerald-200"
              >
                github.com/ZeeshanGul404
              </a>
            </p>
          </div>
        </section>

        {/* ---------- Education ---------- */}
        <section id="education" aria-labelledby="education-heading" className="relative py-20 sm:py-24">
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 h-px w-[min(72rem,90%)] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <SectionHeading index="04" eyebrow="Education" title="Learning Path" id="education-heading" />
            <ol className="relative ml-2 max-w-3xl space-y-8 border-l border-white/10 pl-8 sm:ml-4 sm:pl-10">
              {education.map((item, i) => (
                <li
                  key={item.title}
                  className="reveal relative"
                  style={{ "--reveal-delay": `${i * 110}ms` } as React.CSSProperties}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-8 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-emerald-400 bg-[#050a14] sm:-left-10"
                  />
                  <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
                    <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <span
                      className={
                        item.status === "Completed"
                          ? "rounded-full bg-white/[0.07] px-3 py-1 text-[12px] font-semibold text-slate-200"
                          : "rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[12px] font-semibold text-emerald-200"
                      }
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1 font-medium text-emerald-300">{item.detail}</p>
                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-300">
                    {item.note}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" aria-labelledby="contact-heading" className="relative py-20 sm:py-24">
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 h-px w-[min(72rem,90%)] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="reveal glass relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-emerald-400/16 to-transparent"
              />
              <div className="relative">
                <p className="font-mono text-xs tracking-[0.28em] text-emerald-300 uppercase">
                  05: Contact
                </p>
                <h2
                  id="contact-heading"
                  className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                >
                  Have a project, an opportunity, or just want to say hi?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                  I&apos;m always interested in web development work and learning
                  opportunities. The fastest way to reach me is email: or see
                  everything I&apos;m building on GitHub.
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-bold break-all text-emerald-950 shadow-[0_12px_34px_-10px_rgba(52,211,153,0.65)] transition hover:bg-emerald-300"
                  >
                    {EMAIL}
                  </a>
                  <a
                    href={GITHUB}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/45 hover:text-emerald-200"
                  >
                    github.com/ZeeshanGul404 ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-white/[0.06] py-9">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-center text-sm text-slate-400 sm:flex-row sm:px-8 sm:text-left">
          <p>
            © {year} <span className="font-semibold text-slate-200">Zeeshan Gul</span>
          </p>
          <p>Built with Next.js &amp; Tailwind CSS</p>
          <a href="#top" className="font-medium text-emerald-300 transition hover:text-emerald-200">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
