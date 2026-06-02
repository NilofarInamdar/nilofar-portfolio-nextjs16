"use client";
import { useEffect, useRef, useState } from "react";

// ─── icons ────────────────────────────────────────────────────────────────────

const PlayStoreIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
    <path d="M3.18 23.76c.3.17.64.24.98.2l12.49-11.95L13.1 8.46 3.18 23.76zm16.58-11.56L16.9 10.5 13.73 12l3.14 1.57 2.89-1.37zM2.14.39C1.8.73 1.6 1.29 1.6 2.02v19.96c0 .73.2 1.29.55 1.63l.08.08 11.2-11.19v-.26L2.22.31 2.14.39zm11.4 11.27L2.14.39l.08-.08 11.2 11.15.12.2z" />
  </svg>
);

// ─── data ─────────────────────────────────────────────────────────────────────

const mobileApps = [
  {
    name: "MograConnect",
    category: "Teacher App",
    description:
      "Teacher-centric app for class management, appointment scheduling, item requests, and staff coordination. Achieved a perfect 5.0★ rating across all Play Store reviews.",
    technologies: ["React Native", "Express.js", "Prisma", "Jenkins"],
    color: "#34d399",
    icon: "🔗",
    rating: 5.0,
    featured: true,
    link: "https://play.google.com/store/apps/details?id=com.mograconnect",
    stats: [
      { label: "Active Users", value: "5K+" },
      { label: "Teachers", value: "200+" },
      { label: "Rating", value: "5.0★" },
      { label: "Reviews", value: "100%" },
    ],
  },
  {
    name: "MograHub",
    category: "Education Platform",
    description:
      "Integrated parent-teacher communication platform used by schools across UAE & India. Real-time academic insights, attendance tracking, and grade management.",
    technologies: ["React Native", "Node.js", "MS SQL", "AWS"],
    color: "#38bdf8",
    icon: "🏫",
    rating: 4.4,
    featured: false,
    link: "https://play.google.com/store/apps/details?id=com.mogra.hub",
    stats: [
      { label: "Users", value: "10K+" },
      { label: "Schools", value: "50+" },
    ],
  },
  {
    name: "SRS Dubai",
    category: "School Management",
    description:
      "School management app for School of Research Science, Dubai. Streamlines attendance, grades, and student insights for teachers across the UAE.",
    technologies: ["React Native", "Node.js", "REST APIs", "AWS"],
    color: "#fb923c",
    icon: "🏙️",
    rating: 4.2,
    featured: false,
    link: "https://play.google.com/store/apps/details?id=com.srs.ppn",
    stats: [
      { label: "Users", value: "3K+" },
      { label: "Schools", value: "1" },
    ],
  },
  {
    name: "eRas",
    category: "Resource Allocation",
    description:
      "Educational resource allocation system for managing school resources, classroom scheduling, and staff assignments with real-time analytics.",
    technologies: ["React Native", "Node.js", "MS SQL", "REST APIs"],
    color: "#818cf8",
    icon: "📋",
    rating: 4.5,
    featured: false,
    link: "https://play.google.com/store/apps/details?id=com.eras.ppn",
    stats: [
      { label: "Users", value: "5K+" },
      { label: "Schools", value: "20+" },
    ],
  },
];

const summaryStats = [
  { value: "20K+", label: "Total Downloads", color: "#38bdf8" },
  { value: "4.4★", label: "Avg Rating", color: "#fbbf24" },
  { value: "4", label: "Live Apps", color: "#34d399" },
  { value: "UAE & IN", label: "Markets", color: "#fb923c" },
];

// ─── sub-components ───────────────────────────────────────────────────────────

function PhoneScreen({ color, icon, name }: { color: string; icon: string; name: string }) {
  return (
    <div className="relative shrink-0" style={{ width: 110, height: 220 }}>
      {/* ambient glow */}
      <div className="absolute -inset-3 rounded-[32px] blur-2xl opacity-20 pointer-events-none"
        style={{ background: color }} />
      {/* body */}
      <div className="relative w-full h-full rounded-[22px] overflow-hidden"
        style={{
          background: "var(--card)",
          border: `1.5px solid ${color}45`,
          boxShadow: `0 16px 40px ${color}18, inset 0 1px 0 ${color}20`,
        }}>
        {/* status bar */}
        <div className="flex justify-between items-center px-3 py-2"
          style={{ background: `${color}10` }}>
          <div className="flex gap-0.5 items-center">
            {[30, 50, 70, 100].map((o, i) => (
              <div key={i} className="w-0.5 rounded-full" style={{ height: 6 + i * 2, background: `rgba(255,255,255,${o / 100})` }} />
            ))}
          </div>
          <div className="w-6 h-1.5 rounded-full" style={{ background: `${color}40` }} />
          <div className="w-3.5 h-2 rounded-sm" style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
            <div className="h-full rounded-sm w-3/4" style={{ background: `${color}90` }} />
          </div>
        </div>

        {/* app header bar */}
        <div className="flex items-center gap-2 px-3 py-2.5"
          style={{ background: `${color}18`, borderBottom: `1px solid ${color}15` }}>
          <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs shrink-0"
            style={{ background: `${color}30` }}>
            {icon}
          </div>
          <span className="font-['Syne'] font-bold text-white truncate" style={{ fontSize: 8 }}>{name}</span>
        </div>

        {/* simulated screen content */}
        <div className="px-2.5 py-2 space-y-1.5 flex-1">
          {/* top bar */}
          <div className="h-1.5 rounded-full" style={{ background: `${color}20`, width: "85%" }} />
          <div className="h-1.5 rounded-full" style={{ background: `${color}12`, width: "65%" }} />

          {/* card block */}
          <div className="rounded-xl mt-1.5" style={{ height: 36, background: `${color}12`, border: `1px solid ${color}18` }}>
            <div className="h-full px-2 flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full shrink-0" style={{ background: `${color}50` }} />
              <div className="space-y-0.5 flex-1">
                <div className="h-1 rounded-full" style={{ background: `${color}30`, width: "80%" }} />
                <div className="h-1 rounded-full" style={{ background: `${color}18`, width: "55%" }} />
              </div>
            </div>
          </div>

          {/* 2-col grid */}
          <div className="grid grid-cols-2 gap-1">
            {[60, 40].map((w, i) => (
              <div key={i} className="rounded-lg" style={{ height: 28, background: `${color}${i === 0 ? "15" : "0a"}` }} />
            ))}
          </div>

          {/* list rows */}
          {[80, 95, 70].map((w, i) => (
            <div key={i} className="h-1.5 rounded-full" style={{ background: `${color}${i === 0 ? "14" : "0a"}`, width: `${w}%` }} />
          ))}

          {/* bottom action */}
          <div className="mt-1 rounded-xl" style={{ height: 22, background: `linear-gradient(135deg,${color}40,${color}20)` }}>
            <div className="h-full flex items-center justify-center">
              <div className="h-1.5 rounded-full w-12" style={{ background: `${color}70` }} />
            </div>
          </div>
        </div>

        {/* bottom nav */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-around items-center py-1.5 px-2"
          style={{ background: "var(--bg3)", borderTop: `1px solid ${color}12` }}>
          {[true, false, false, false].map((active, i) => (
            <div key={i} className="w-4 h-4 rounded-full flex items-center justify-center"
              style={{ background: active ? `${color}20` : "transparent" }}>
              <div className="w-1.5 h-1.5 rounded-full"
                style={{ background: active ? color : "rgba(255,255,255,0.2)" }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} viewBox="0 0 20 20" className="w-4 h-4"
          fill={s <= Math.round(rating) ? "#fbbf24" : "var(--text-faint)"}>
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="font-['Space_Mono'] text-xs ml-1" style={{ color: "var(--text-sec)" }}>{rating.toFixed(1)}</span>
    </div>
  );
}

// ─── main ─────────────────────────────────────────────────────────────────────

export default function Projects() {
  const [visible, setVisible] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const idx = parseInt((e.target as HTMLElement).dataset.card ?? "-1");
          if (idx >= 0) setVisible((v) => new Set([...v, idx]));
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll("[data-card]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const featured = mobileApps[0];
  const rest = mobileApps.slice(1);

  return (
    <section id="projects" ref={sectionRef} className="py-28 relative overflow-hidden">
      {/* ── backgrounds ── */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, var(--bg), var(--bg2), var(--bg))" }} />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-125 h-125 bg-[#34d399] rounded-full blur-[280px] opacity-[0.04]" />
        <div className="absolute bottom-1/4 left-1/4 w-125 h-96 bg-[#818cf8] rounded-full blur-[280px] opacity-[0.04]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* ── header ── */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-5 px-5 py-2 rounded-full"
            style={{ background: "rgba(56,189,248,0.07)", border: "1px solid rgba(56,189,248,0.2)" }}>
            <span className="w-2 h-2 rounded-full bg-[#38bdf8] animate-pulse" />
            <span className="font-['Space_Mono'] text-xs tracking-[3px] uppercase text-[#38bdf8]">
              Mobile Applications
            </span>
          </div>
          <h2 className="font-['Syne'] font-black leading-tight text-white mb-5"
            style={{ fontSize: "clamp(2.8rem,6vw,4.5rem)" }}>
            Live on{" "}
            <span className="gradient-text">Play Store</span>
          </h2>
          <p className="max-w-xl mx-auto text-sm md:text-base leading-relaxed" style={{ color: "var(--text-sec)" }}>
            Production React Native apps serving thousands of daily active users across
            UAE &amp; India — with measurable ratings and real-world impact.
          </p>

          {/* React Native badge */}
          <div className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full"
            style={{ background: "rgba(129,140,248,0.08)", border: "1px solid rgba(129,140,248,0.2)" }}>
            <span className="text-sm">⚛️</span>
            <span className="font-['Space_Mono'] text-[0.6rem] text-[#818cf8] tracking-wider">All built with React Native</span>
          </div>
        </div>

        {/* ── featured card ── */}
        <div
          data-card={0}
          className="mb-6 rounded-2xl overflow-hidden transition-all duration-700"
          style={{
            background: "var(--card)",
            border: `1px solid ${featured.color}25`,
            backdropFilter: "blur(24px)",
            opacity: visible.has(0) ? 1 : 0,
            transform: visible.has(0) ? "translateY(0)" : "translateY(28px)",
          }}
        >
          {/* Rainbow top line */}
          <div className="h-px w-full"
            style={{ background: `linear-gradient(90deg, transparent, ${featured.color}, #fbbf24, ${featured.color}, transparent)` }} />

          <div className="flex flex-col md:flex-row gap-8 p-7 md:p-10">
            {/* Left: phone + badges */}
            <div className="flex flex-col items-center gap-5 shrink-0">
              <PhoneScreen color={featured.color} icon={featured.icon} name={featured.name} />

              {/* Perfect rating badge */}
              <div className="text-center px-4 py-2 rounded-2xl"
                style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)" }}>
                <div className="font-['Syne'] font-black text-2xl text-[#fbbf24]">5.0★</div>
                <div className="font-['Space_Mono'] text-[0.55rem] text-[#92740a] uppercase tracking-widest mt-0.5">
                  Perfect Score
                </div>
              </div>
            </div>

            {/* Right: details */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 flex-wrap mb-3">
                  <span className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-wider"
                    style={{ color: featured.color }}>{featured.category}</span>
                  <span className="font-['Space_Mono'] text-[0.55rem] px-2.5 py-1 rounded-full text-[#34d399]"
                    style={{ background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.2)" }}>
                    ✦ Featured App
                  </span>
                </div>

                <h3 className="font-['Syne'] font-black text-3xl md:text-4xl text-white mb-3 leading-tight">
                  {featured.name}
                </h3>

                <StarRow rating={featured.rating} />

                <p className="text-sm leading-relaxed mt-4 mb-6 max-w-lg" style={{ color: "var(--text-sec)" }}>
                  {featured.description}
                </p>

                {/* Stats grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {featured.stats.map((s) => (
                    <div key={s.label} className="text-center p-3 rounded-xl"
                      style={{ background: `${featured.color}08`, border: `1px solid ${featured.color}18` }}>
                      <div className="font-['Syne'] font-bold text-lg leading-tight"
                        style={{ color: featured.color }}>{s.value}</div>
                      <div className="font-['Space_Mono'] text-[0.5rem] uppercase tracking-widest mt-1" style={{ color: "var(--text-dim)" }}>
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {featured.technologies.map((t) => (
                    <span key={t}
                      className="px-3 py-1 rounded-full text-xs font-['Space_Mono']"
                      style={{ background: `${featured.color}10`, color: featured.color, border: `1px solid ${featured.color}25` }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <a href={featured.link} target="_blank" rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-xl font-['Syne'] font-bold text-sm tracking-wide transition-all duration-300 hover:scale-105 hover:-translate-y-1 w-fit"
                style={{
                  background: `linear-gradient(135deg,${featured.color},${featured.color}c0)`,
                  color: "#030712",
                  boxShadow: `0 8px 30px ${featured.color}30`,
                }}>
                <PlayStoreIcon />
                View on Google Play
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* ── 3-card grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {rest.map((app, i) => {
            const idx = i + 1;
            const isVis = visible.has(idx);
            return (
              <div
                key={app.name}
                data-card={idx}
                className="group relative rounded-2xl flex flex-col overflow-hidden transition-all duration-700 hover:-translate-y-2"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  backdropFilter: "blur(24px)",
                  opacity: isVis ? 1 : 0,
                  transform: isVis ? "translateY(0)" : "translateY(32px)",
                  transitionDelay: `${i * 80}ms`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.border = `1px solid ${app.color}40`;
                  el.style.boxShadow = `0 20px 60px ${app.color}15`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.border = "1px solid var(--border)";
                  el.style.boxShadow = "none";
                }}
              >
                {/* Colored top band */}
                <div className="h-0.5 w-full"
                  style={{ background: `linear-gradient(90deg,transparent,${app.color},transparent)`, opacity: 0.6 }} />

                {/* Phone mockup header */}
                <div className="flex items-center justify-center pt-7 pb-5"
                  style={{ background: `radial-gradient(ellipse at 50% 0%, ${app.color}10, transparent 70%)` }}>
                  <PhoneScreen color={app.color} icon={app.icon} name={app.name} />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5 pt-3">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <span className="font-['Space_Mono'] text-[0.55rem] uppercase tracking-wider block mb-1"
                        style={{ color: app.color }}>{app.category}</span>
                      <h3 className="font-['Syne'] font-bold text-lg text-white leading-snug group-hover:text-[#38bdf8] transition-colors">
                        {app.name}
                      </h3>
                    </div>
                  </div>

                  <StarRow rating={app.rating} />

                  <p className="text-xs leading-relaxed my-4 flex-1"
                    style={{ color: "var(--text-dim)", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {app.description}
                  </p>

                  {/* Mini stats */}
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {app.stats.map((s) => (
                      <div key={s.label} className="text-center p-2.5 rounded-xl"
                        style={{ background: `${app.color}08`, border: `1px solid ${app.color}15` }}>
                        <div className="font-['Syne'] font-bold text-base" style={{ color: app.color }}>{s.value}</div>
                        <div className="font-['Space_Mono'] text-[0.5rem] uppercase tracking-widest mt-0.5" style={{ color: "var(--text-dim)" }}>
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {app.technologies.slice(0, 3).map((t) => (
                      <span key={t}
                        className="px-2 py-0.5 rounded-full text-[0.55rem] font-['Space_Mono']"
                        style={{ background: `${app.color}10`, color: app.color, border: `1px solid ${app.color}20` }}>
                        {t}
                      </span>
                    ))}
                    {app.technologies.length > 3 && (
                      <span className="px-2 py-0.5 rounded-full text-[0.55rem] font-['Space_Mono']"
                        style={{ color: "var(--text-dim)", background: "var(--border-faint)", border: "1px solid var(--border)" }}>
                        +{app.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Play Store link */}
                  <a href={app.link} target="_blank" rel="noopener noreferrer"
                    className="group/btn mt-auto flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-['Space_Mono'] font-bold tracking-wide transition-all duration-300 hover:gap-3"
                    style={{ background: `${app.color}12`, color: app.color, border: `1px solid ${app.color}28` }}>
                    <PlayStoreIcon />
                    Play Store
                    <span className="transition-transform group-hover/btn:translate-x-1">→</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── summary bar ── */}
        <div className="rounded-2xl overflow-hidden"
          style={{ background: "var(--card)", border: "1px solid var(--border)", backdropFilter: "blur(20px)" }}>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/[0.05]">
            {summaryStats.map((s) => (
              <div key={s.label} className="text-center py-7 px-4 group transition-all hover:bg-white/[0.02]">
                <div className="font-['Syne'] font-black text-3xl mb-1.5"
                  style={{
                    background: `linear-gradient(135deg,${s.color},${s.color}70)`,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  }}>
                  {s.value}
                </div>
                <div className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-widest" style={{ color: "var(--text-dim)" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
