import React from "react";
import TopBar from "@/components/topbar";
import Image from "next/image";
import Stat from "@/components/stat";
import Footer from "@/components/footer";

const projects = [
  {
    n: "01",
    year: "2026",
    title: "Baking Story Mobile App",
    role: "Mobile App · Bakery",
    stack: "Flutter · MySQL · Firebase · Docker · Git · CI/CD",
    img: "/assets/baking-story.webp",
    kind: "phone" as const,
    href: "https://play.google.com/store/apps/details?id=id.bakingstory.app",
  },
  {
    n: "02",
    year: "2026",
    title: "Choice Community Health CRM",
    role: "CRM · Health",
    stack: "React · PostgresSQL · Supabase · Git · CI/CD",
    img: "/assets/choice-crm.webp",
    kind: "web" as const,
    href: undefined,
  },
  {
    n: "03",
    year: "2025",
    title: "Suika E-commerce Website",
    role: "E-commerce · Food & Beverage",
    stack: "Next.js · Tailwind CSS · MySQL · Laravel · Docker · Git · CI/CD",
    img: "/assets/suika-web.webp",
    kind: "web" as const,
    href: "https://suika.id",
  },
  {
    n: "04",
    year: "2025",
    title: "Niko Electronic ERP System",
    role: "ERP · Electronics",
    stack: "Laravel · MySQL · Docker · Git · CI/CD · Next.js · Tailwind CSS",
    img: "/assets/nei-sales-cover.webp",
    kind: "web" as const,
    href: undefined,
  },
  {
    n: "05",
    year: "2025",
    title: "Nusacita Company Profile Website",
    role: "Website · Company Profile",
    stack: "Next.js · Tailwind CSS · MySQL · Laravel · Docker · Git · CI/CD",
    img: "/assets/nusacita.webp",
    kind: "web" as const,
    href: "https://nusacita.co.id",
  },
];

const services = [
  {
    n: "I",
    title: "Product engineering",
    body: "End-to-end development of considered web products — from the first schema to the last pixel.",
  },
  {
    n: "II",
    title: "Platform & API",
    body: "Durable backends, typed APIs, and infrastructure that stays quiet under weight.",
  },
  {
    n: "III",
    title: "Design engineering",
    body: "Systems, interactions, and the fine surface work that makes software feel finished.",
  },
];

const stack = [
  ["Languages", "TypeScript · Go · Rust · SQL · PHP"],
  ["Frontend", "React · Next.js · TanStack · Tailwind"],
  ["Backend", "Laravel · Node · Postgres · Redis · tRPC · gRPC · MySQL"],
  ["Infra", "Cloudflare · Fly.io · Docker · Terraform · Git · CI/CD"],
  ["Tooling", "Vite · Turborepo · Playwright · Figma · VSCode · Cursor"],
  ["Mobile", "Flutter · React Native · Swift · Kotlin · Dart"],
];

const timeline = [
  {
    y: "2026 —",
    r: "Backend Developer",
    p: "Esa Creatives, South Tangerang",
  },
  {
    y: "2026",
    r: "Software Engineer",
    p: "Choice Community Health, Melbourne",
  },
  {
    y: "2025 — 2026",
    r: "Frontend Developer",
    p: "Esa Creatives, South Tangerang",
  },
  {
    y: "2024 — 2025",
    r: "Full Stack Developer Intern",
    p: "Dynamics Management Solutions, Jakarta",
  },
];

export default function HomePage() {
  return (
    <div className="h-screen w-full">
      <TopBar />
      <section className="relative min-h-svh w-full overflow-hidden">
        <Image
          src="/assets/hero-alfred-alt.webp"
          alt="Alfredo Vetsera at his desk"
          fill
          priority
          unoptimized
          className="object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-ink/35 via-ink/10 to-black/70" />

        <div className="relative z-10 flex flex-col justify-between min-h-svh px-6 md:px-10 pt-28 pb-10">
          <div className="max-w-6xl">
            <h1 className="display-xl mt-8 text-background drop-shadow-sm">
              Full Stack
              <br />
              <span className="font-serif italic normal-case tracking-tight">
                crafted
              </span>{" "}
              systems
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-4 md:col-start-1">
              <div className="eyebrow text-background/80">§ Introduction</div>
              <p className="mt-3 text-background text-base md:text-lg leading-relaxed max-w-sm">
                Alfredo Vetsera — an independent developer building measured,
                durable software for studios, founders, and cultural
                institutions.
              </p>
            </div>
            <div className="md:col-span-3 md:col-start-9 md:text-right">
              <div className="eyebrow text-background/80">Currently</div>
              <p className="mt-3 text-background text-sm leading-relaxed">
                Surabaya, Indonesia
                <br />
                -7.25° S / 112.75° E
              </p>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="border-y border-foreground/15 overflow-hidden">
          <div className="flex whitespace-nowrap animate-[marquee_40s_linear_infinite] gap-16 py-4 text-2xl md:text-3xl font-display uppercase tracking-tight">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-16 shrink-0">
                {[
                  "React",
                  "TypeScript",
                  "Postgres",
                  "Laravel",
                  "MySQL",
                  "Docker",
                  "Git",
                  "Go",
                  "Next.js",
                  "gRPC",
                  "Cloudflare",
                  "Design Systems",
                ].map((w) => (
                  <span key={w} className="flex items-center gap-16">
                    <span>{w}</span>
                    <span className="text-accent">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="studio" className="px-6 md:px-10 py-24 md:py-40">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-3">
            <div className="eyebrow text-muted-foreground">
              § 01 — The Studio
            </div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <p className="display-lg">
              A quiet practice for the{" "}
              <span className="font-serif italic normal-case">considered </span>
              corners of the internet.
            </p>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-6">
            <Image
              src="/assets/about-wide.webp"
              alt="Studio workspace"
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full h-105 md:h-130 object-cover"
            />
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8 flex flex-col justify-between">
            <div className="space-y-6 text-[15px] leading-relaxed text-foreground/85">
              <p>
                I&apos;ve been building on the web for a decade — first as a
                frontend engineer inside product teams, then as a software
                engineer shaping software platforms, and today as an independent
                practitioner working shoulder-to-shoulder with a small handful
                of studios and founders each year.
              </p>
              <p>
                My work sits between engineering and craft: typed backends,
                honest APIs, and interfaces that feel inevitable. Everything I
                ship is meant to age well.
              </p>
            </div>
            <div className="mt-10 border-t border-foreground/20 pt-6 grid grid-cols-2 gap-4">
              <Stat k="Years shipping" v="2" />
              <Stat k="Products released" v="10" />
              <Stat k="Studios engaged" v="3" />
              <Stat k="Coffee, daily" v="∞" />
            </div>
          </div>
        </div>
      </section>
      <section id="work" className="border-t border-foreground/20">
        <div className="px-6 md:px-10 pt-16 pb-8 grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-3">
            <div className="eyebrow text-muted-foreground">
              § 02 — Selected Work
            </div>
          </div>
          <div className="col-span-12 md:col-span-9 flex items-end justify-between">
            <h2 className="display-lg">Recent projects</h2>
            <div className="hidden md:block eyebrow text-muted-foreground">
              2024 — 2026
            </div>
          </div>
        </div>

        <ul className="border-t border-foreground/20">
          {projects.map((p) => {
            const href = p.href;
            const isExternal = Boolean(href?.startsWith("http"));
            const rowClassName =
              "grid grid-cols-12 gap-4 px-6 md:px-10 py-8 md:py-10 items-center hover:bg-sand/60 transition-colors";

            const content = (
              <>
                <div className="col-span-2 md:col-span-1 font-mono text-xs text-muted-foreground">
                  {p.n}
                </div>
                <div className="col-span-10 md:col-span-4">
                  <div className="font-display uppercase text-2xl md:text-4xl tracking-tight">
                    {p.title}
                  </div>
                </div>
                <div className="col-span-12 md:col-span-3 text-sm text-muted-foreground">
                  {p.role}
                </div>
                <div className="col-span-8 md:col-span-3 font-mono text-xs text-muted-foreground uppercase tracking-wider">
                  {p.stack}
                </div>
                <div className="col-span-4 md:col-span-1 text-right font-mono text-xs text-muted-foreground">
                  {p.year}
                  {href ? " ↗" : ""}
                </div>
                <div className="col-span-12 mt-4 hidden md:block opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-112 overflow-hidden transition-all duration-500">
                  {p.kind === "phone" ? (
                    <div className="flex justify-center py-2">
                      <div className="relative h-80 aspect-9/19.5 overflow-hidden rounded-[1.75rem] bg-ink/5 ring-1 ring-foreground/10 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)]">
                        <Image
                          src={p.img}
                          alt={p.title}
                          fill
                          loading="lazy"
                          unoptimized
                          sizes="160px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-sm">
                      <Image
                        src={p.img}
                        alt={p.title}
                        width={1600}
                        height={900}
                        loading="lazy"
                        unoptimized
                        className="aspect-16/7 w-full object-cover object-top"
                      />
                    </div>
                  )}
                </div>
              </>
            );

            return (
              <li key={p.n} className="group border-b border-foreground/20">
                {href ? (
                  <a
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={rowClassName}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={rowClassName}>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
      <section id="craft" className="px-6 md:px-10 py-24 md:py-40 bg-sand/60">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-3">
            <div className="eyebrow text-muted-foreground">§ 03 — Practice</div>
          </div>
          <div className="col-span-12 md:col-span-9">
            <h2 className="display-lg">
              Three ways
              <span className="font-serif italic normal-case"> we </span>
              might build together.
            </h2>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-foreground/20 border border-foreground/20">
          {services.map((s) => (
            <div
              key={s.n}
              className="bg-background p-8 md:p-10 min-h-70 flex flex-col"
            >
              <div className="font-mono text-xs text-accent tracking-widest">
                {s.n}
              </div>
              <h3 className="mt-6 font-display uppercase text-xl tracking-tight">
                {s.title}
              </h3>
              <p className="mt-4 text-sm text-foreground/75 leading-relaxed">
                {s.body}
              </p>
              <div className="mt-auto pt-8 eyebrow text-muted-foreground">
                Enquire →
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="px-6 md:px-10 py-24 md:py-40 border-t border-foreground/20">
        <div className="grid grid-cols-12 gap-6 md:gap-10">
          <div className="col-span-12 md:col-span-6">
            <div className="eyebrow text-muted-foreground">
              § 04 — Instruments
            </div>
            <h2 className="display-lg mt-6">The stack</h2>
            <dl className="mt-10 divide-y divide-foreground/20 border-t border-foreground/20">
              {stack.map(([k, v]) => (
                <div key={k} className="grid grid-cols-12 py-5">
                  <dt className="col-span-4 eyebrow text-muted-foreground">
                    {k}
                  </dt>
                  <dd className="col-span-8 font-display uppercase tracking-tight text-lg">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <div className="eyebrow text-muted-foreground">
              § 05 — Chronology
            </div>
            <h2 className="display-lg mt-6">
              A journey,
              <br />
              plainly.
            </h2>
            <ol className="mt-10 border-t border-foreground/20">
              {timeline.map((t) => (
                <li
                  key={t.y}
                  className="grid grid-cols-12 gap-4 py-6 border-b border-foreground/20"
                >
                  <div className="col-span-4 font-mono text-xs text-muted-foreground pt-1">
                    {t.y}
                  </div>
                  <div className="col-span-8">
                    <div className="font-display uppercase tracking-tight text-lg">
                      {t.r}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {t.p}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <Footer />
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
