"use client";
import { useEffect, useRef, useState } from "react";

// ─── data ─────────────────────────────────────────────────────────────────────

const WORK = {
  company: "Mograsys Solutions",
  role: "Full Stack Developer",
  period: "Mar 2022 – Present",
  duration: "3.4 Years",
  location: "Navi Mumbai, Maharashtra",
  type: "Onsite · Remote",
  highlights: [
    "Built 6+ production web applications serving 50K+ users",
    "Led React Native mobile development — 4 live apps on Play Store",
    "Managed CI/CD pipelines with Jenkins deployed on AWS",
    "Delivered across education, HR, travel, finance & quality domains",
  ],
};

const projects = [
  {
    name: "Online Admission Parent Portal",
    category: "Web Application",
    description:
      "Complete online admission system enabling parents to apply, track status, upload documents, and receive real-time updates — streamlining the entire admission workflow.",
    technologies: ["React.js", "Node.js", "MS SQL", "AWS", "TypeScript"],
    color: "#38bdf8",
    icon: "🎓",
    features: ["Real-time Tracking", "Document Upload", "Auto Notifications", "Payment Gateway"],
    impact: "10K+ admissions processed",
  },
  {
    name: "MograTrips",
    category: "Travel Management",
    description:
      "Comprehensive travel management platform for booking trips, managing itineraries, tracking expenses, and coordinating group travel with real-time sync.",
    technologies: ["React.js", "Node.js", "Express.js", "Prisma", "AWS"],
    color: "#34d399",
    icon: "✈️",
    features: ["Trip Booking Engine", "Itinerary Manager", "Expense Tracking", "Group Coordination"],
    impact: "500+ trips managed",
  },
  {
    name: "MograHR",
    category: "HR Management",
    description:
      "Full-featured HR system handling employee onboarding, attendance, payroll, leave management, and performance evaluations with analytics dashboards.",
    technologies: ["React.js", "Node.js", "MS SQL", "Jenkins", "CI/CD"],
    color: "#fb923c",
    icon: "👥",
    features: ["Onboarding Flow", "Attendance Tracking", "Payroll Engine", "Performance Analytics"],
    impact: "300+ employees managed",
  },
  {
    name: "MograQMS",
    category: "Quality Management",
    description:
      "Quality Management System for tracking metrics, audits, compliance, and continuous improvement processes with comprehensive reporting capabilities.",
    technologies: ["React.js", "TypeScript", "Node.js", "REST APIs", "AWS"],
    color: "#818cf8",
    icon: "✓",
    features: ["Metrics Dashboard", "Audit Management", "Compliance Monitor", "Advanced Reports"],
    impact: "100% audit coverage",
  },
  {
    name: "MograGrade",
    category: "Education Platform",
    description:
      "Grade management system for educational institutions — grade entry, report card generation, student performance analytics, and parent communication.",
    technologies: ["React.js", "Node.js", "MS SQL", "Express.js", "AWS"],
    color: "#f472b6",
    icon: "📊",
    features: ["Grade Entry", "Report Cards", "Performance Analytics", "Parent Portal"],
    impact: "5K+ students tracked",
  },
  {
    name: "Moneta",
    category: "Financial Application",
    description:
      "Financial management app for tracking expenses, budgeting, investment monitoring, and financial planning with secure data handling and real-time insights.",
    technologies: ["React.js", "TypeScript", "Node.js", "Prisma", "AWS"],
    color: "#a78bfa",
    icon: "💰",
    features: ["Expense Tracking", "Budget Management", "Investment Monitor", "Financial Planning"],
    impact: "₹1Cr+ transactions tracked",
  },
];

const STATS = [
  { value: "6+", label: "Apps Delivered", color: "#38bdf8" },
  { value: "50K+", label: "Users Served", color: "#34d399" },
  { value: "99.9%", label: "Uptime", color: "#fb923c" },
  { value: "3.4yr", label: "Experience", color: "#a78bfa" },
];

// rest grid col-span pattern: 1, 2, 2, 1, 3
const REST_SPANS = [1, 2, 2, 1, 3];

// ─── Browser Mockup ────────────────────────────────────────────────────────────

function BrowserMockup({ color, rows = 3, wide = false }: { color: string; rows?: number; wide?: boolean }) {
  return (
    <div className="w-full rounded-xl overflow-hidden"
      style={{
        background: "var(--card)",
        border: `1px solid ${color}20`,
        boxShadow: `0 16px 48px ${color}10`,
      }}>

      {/* Chrome bar */}
      <div className="flex items-center gap-2 px-3 py-2.5"
        style={{ background: "var(--bg3)", borderBottom: `1px solid ${color}12` }}>
        {/* traffic lights */}
        <div className="flex gap-1.5 shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        {/* nav arrows */}
        <div className="flex gap-1 shrink-0">
          {["‹", "›"].map((a) => (
            <span key={a} className="text-xs font-bold w-4 text-center" style={{ color: "var(--text-faint)" }}>{a}</span>
          ))}
        </div>
        {/* url bar */}
        <div className="flex-1 h-5 rounded flex items-center gap-1.5 px-2"
          style={{ background: "var(--bg3)", border: `1px solid ${color}12` }}>
          <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: `${color}70` }} />
          <div className="h-1 rounded-full" style={{ background: `${color}18`, width: wide ? 120 : 80 }} />
        </div>
      </div>

      {/* App window */}
      <div className="flex" style={{ minHeight: wide ? 180 : rows * 36 + 56 }}>
        {/* Sidebar */}
        <div className="shrink-0 py-3 px-2 flex flex-col gap-2"
          style={{ width: wide ? 52 : 40, background: "var(--bg3)", borderRight: `1px solid ${color}08` }}>
          <div className="rounded-lg mb-2" style={{ width: wide ? 32 : 24, height: wide ? 32 : 24, background: `${color}20` }} />
          {[100, 80, 65, 80, 55, 45].map((w, i) => (
            <div key={i} className="h-1.5 rounded-full"
              style={{ width: `${w}%`, background: i === 0 ? `${color}50` : `${color}15` }} />
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-2.5 space-y-2 min-w-0">
          {/* Top row */}
          <div className="flex items-center justify-between gap-2">
            <div className="h-2 rounded w-20" style={{ background: `${color}25` }} />
            <div className="flex gap-1">
              <div className="h-4 rounded px-2" style={{ background: `${color}18`, width: 32 }} />
              <div className="h-4 rounded px-2" style={{ background: `${color}30`, width: 24 }} />
            </div>
          </div>

          {/* Stats cards */}
          <div className="grid gap-1.5" style={{ gridTemplateColumns: wide ? "repeat(4,1fr)" : "repeat(3,1fr)" }}>
            {Array.from({ length: wide ? 4 : 3 }).map((_, i) => (
              <div key={i} className="rounded-lg p-1.5"
                style={{ background: `${color}${["22", "18", "12", "0e"][i]}` }}>
                <div className="h-2 rounded-full mb-1" style={{ background: `${color}50`, width: "70%" }} />
                <div className="h-1.5 rounded-full" style={{ background: `${color}25`, width: "45%" }} />
              </div>
            ))}
          </div>

          {/* Table / list */}
          <div className="rounded-lg overflow-hidden" style={{ border: `1px solid ${color}0a` }}>
            {Array.from({ length: rows }).map((_, i) => (
              <div key={i} className="flex items-center gap-2 px-2 py-1.5"
                style={{ background: i % 2 === 0 ? `${color}06` : "transparent", borderBottom: i < rows - 1 ? `1px solid ${color}08` : "none" }}>
                <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: `${color}${i === 0 ? "70" : "35"}` }} />
                <div className="h-1.5 rounded-full flex-1" style={{ background: `${color}${["20", "15", "10", "0c"][i] ?? "0c"}` }} />
                <div className="h-1.5 rounded-full shrink-0" style={{ background: `${color}12`, width: 24 }} />
              </div>
            ))}
          </div>

          {wide && (
            <div className="grid grid-cols-2 gap-1.5">
              <div className="rounded-lg" style={{ height: 36, background: `${color}10` }} />
              <div className="rounded-lg" style={{ height: 36, background: `${color}08` }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── main ─────────────────────────────────────────────────────────────────────

export default function Experience() {
  const [visible, setVisible] = useState<Set<string>>(new Set());
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const key = (e.target as HTMLElement).dataset.key;
          if (key) setVisible((v) => new Set([...v, key]));
        });
      },
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll("[data-key]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const vis = (key: string, delay = 0, base: React.CSSProperties = {}) => ({
    "data-key": key,
    style: {
      ...base,
      opacity: visible.has(key) ? 1 : 0,
      transform: visible.has(key) ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    },
  });

  const featured = projects[0];
  const rest = projects.slice(1);

  return (
    <section id="experience" ref={sectionRef} className="py-28 relative overflow-hidden">
      {/* ── background ── */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, var(--bg), var(--bg2), var(--bg))" }} />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-150 h-96 bg-[#38bdf8] rounded-full blur-[280px] opacity-[0.04]" />
        <div className="absolute bottom-1/4 right-1/4 w-125 h-96 bg-[#818cf8] rounded-full blur-[280px] opacity-[0.04]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* ── header ── */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-5 px-5 py-2 rounded-full"
            style={{ background: "rgba(56,189,248,0.07)", border: "1px solid rgba(56,189,248,0.2)" }}>
            <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
            <span className="font-['Space_Mono'] text-xs tracking-[3px] uppercase text-[#38bdf8]">Portfolio Projects</span>
          </div>
          <h2 className="font-['Syne'] font-black leading-tight text-white mb-5"
            style={{ fontSize: "clamp(2.8rem,6vw,4.5rem)" }}>
            Web Applications{" "}
            <span className="gradient-text">I&apos;ve Built</span>
          </h2>
          <p className="max-w-xl mx-auto text-sm md:text-base leading-relaxed" style={{ color: "var(--text-sec)" }}>
            End-to-end production apps serving thousands of users across education, travel, HR, and finance.
          </p>
        </div>

        {/* ── work experience card ── */}
        <div className="mb-14" {...vis("work")}>
          <div className="relative rounded-2xl overflow-hidden"
            style={{ background: "var(--card)", border: "1px solid rgba(56,189,248,0.15)", backdropFilter: "blur(24px)" }}>
            <div className="h-0.5 w-full" style={{ background: "linear-gradient(90deg,#38bdf8,#818cf8,#34d399,#fb923c)" }} />

            <div className="p-7 md:p-8 grid md:grid-cols-3 gap-8 items-center">
              {/* Company */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34d399] opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#34d399]" />
                  </span>
                  <span className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-widest" style={{ color: "#34d399" }}>Currently Employed</span>
                </div>
                <h3 className="font-['Syne'] font-black text-2xl text-white mb-1">{WORK.company}</h3>
                <p className="font-['Space_Mono'] text-sm text-[#38bdf8] mb-4">{WORK.role}</p>
                <div className="space-y-2.5">
                  {[
                    { icon: "📅", text: WORK.period, badge: WORK.duration },
                    { icon: "📍", text: WORK.location },
                    { icon: "💻", text: WORK.type },
                  ].map(({ icon, text, badge }) => (
                    <div key={text} className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-xs opacity-40">{icon}</span>
                      <span className="font-['Space_Mono'] text-xs" style={{ color: "var(--text-muted)" }}>{text}</span>
                      {badge && (
                        <span className="font-['Space_Mono'] text-[0.55rem] px-2 py-0.5 rounded-full text-[#38bdf8]"
                          style={{ background: "rgba(56,189,248,0.1)", border: "1px solid rgba(56,189,248,0.2)" }}>
                          {badge}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="md:col-span-2">
                <p className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-widest mb-4" style={{ color: "var(--text-dimmer)" }}>Key Achievements</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {WORK.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl transition-colors hover:bg-[#38bdf8]/[0.04]"
                      style={{ background: "rgba(56,189,248,0.03)", border: "1px solid rgba(56,189,248,0.08)" }}>
                      <span className="text-[#38bdf8] shrink-0 mt-px">✦</span>
                      <span className="text-xs leading-relaxed" style={{ color: "var(--text-sec)" }}>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── section divider ── */}
        <div className="flex items-center gap-4 mb-8">
          <span className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-widest" style={{ color: "var(--text-faint)" }}>Projects Delivered</span>
          <div className="flex-1 h-px" style={{ background: "var(--border-faint)" }} />
          <span className="font-['Space_Mono'] text-[0.6rem]" style={{ color: "var(--text-faint)" }}>6 applications</span>
        </div>

        {/* ── FEATURED CARD ── */}
        <div className="mb-5 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 group"
          {...vis("p0", 0, { background: "var(--card)", border: `1px solid ${featured.color}20`, backdropFilter: "blur(24px)" })}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.border = `1px solid ${featured.color}40`;
            el.style.boxShadow = `0 24px 80px ${featured.color}12`;
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.border = `1px solid ${featured.color}20`;
            el.style.boxShadow = "none";
          }}
        >
          <div className="h-px w-full"
            style={{ background: `linear-gradient(90deg, transparent, ${featured.color}, transparent)` }} />

          <div className="flex flex-col lg:flex-row gap-0">
            {/* Left: browser mockup */}
            <div className="lg:w-3/5 p-6 lg:p-8"
              style={{ background: `radial-gradient(ellipse at 30% 50%, ${featured.color}06, transparent 70%)` }}>
              <BrowserMockup color={featured.color} rows={4} wide />
            </div>

            {/* Right: details */}
            <div className="lg:w-2/5 p-6 lg:py-8 lg:pr-8 flex flex-col justify-center"
              style={{ borderLeft: "1px solid var(--border-faint)" }}>
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-wider"
                  style={{ color: featured.color }}>{featured.category}</span>
                <span className="font-['Space_Mono'] text-[0.55rem] px-2.5 py-1 rounded-full text-[#34d399]"
                  style={{ background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.18)" }}>
                  ✦ Featured
                </span>
              </div>

              <h3 className="font-['Syne'] font-black text-2xl md:text-3xl text-white mb-3 leading-tight">
                {featured.name}
              </h3>

              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>{featured.description}</p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-2 mb-5">
                {featured.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-xs" style={{ color: "var(--text-sec)" }}>
                    <span className="w-4 h-4 rounded flex items-center justify-center text-[10px] shrink-0 font-bold"
                      style={{ background: `${featured.color}18`, color: featured.color }}>✓</span>
                    {f}
                  </div>
                ))}
              </div>

              {/* Impact */}
              <div className="mb-4 font-['Space_Mono'] text-xs px-3 py-1.5 rounded-full w-fit"
                style={{ color: featured.color, background: `${featured.color}12`, border: `1px solid ${featured.color}28` }}>
                {featured.impact}
              </div>

              {/* Tech */}
              <div className="flex flex-wrap gap-1.5">
                {featured.technologies.map((t) => (
                  <span key={t}
                    className="px-2.5 py-1 rounded-full text-[0.6rem] font-['Space_Mono'] transition-all hover:scale-105"
                    style={{ background: `${featured.color}10`, color: featured.color, border: `1px solid ${featured.color}22` }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── BENTO GRID (rest 5) ── */}
        {/* Pattern: [1][2] / [2][1] / [3] */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {rest.map((project, i) => {
            const span = REST_SPANS[i];
            const isWide = span === 3;
            const isMed = span === 2;
            const delay = (i + 1) * 70;

            return (
              <div
                key={project.name}
                className={`group relative rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                  span === 3 ? "md:col-span-3" : span === 2 ? "md:col-span-2" : "md:col-span-1"
                }`}
                {...vis(`p${i + 1}`, delay, {
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  backdropFilter: "blur(24px)",
                })}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.border = `1px solid ${project.color}35`;
                  el.style.boxShadow = `0 20px 60px ${project.color}12`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.border = "1px solid var(--border)";
                  el.style.boxShadow = "none";
                }}
              >
                {/* top accent */}
                <div className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg,transparent,${project.color},transparent)` }} />
                {/* faded number */}
                <div className="absolute bottom-3 right-4 font-['Syne'] font-black select-none pointer-events-none leading-none"
                  style={{ fontSize: isWide ? 80 : 60, color: project.color, opacity: 0.04 }}>
                  {String(i + 2).padStart(2, "0")}
                </div>

                {isWide ? (
                  /* ── FULL-WIDTH HORIZONTAL ── */
                  <div className="flex flex-col md:flex-row gap-0">
                    {/* Details left */}
                    <div className="md:w-2/5 p-6 md:p-7 flex flex-col justify-center">
                      <span className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-wider mb-2 block"
                        style={{ color: project.color }}>{project.category}</span>
                      <h3 className="font-['Syne'] font-bold text-2xl text-white mb-3 leading-snug">{project.name}</h3>
                      <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>{project.description}</p>
                      <div className="font-['Space_Mono'] text-xs px-3 py-1.5 rounded-full w-fit mb-4"
                        style={{ color: project.color, background: `${project.color}12`, border: `1px solid ${project.color}28` }}>
                        {project.impact}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((t) => (
                          <span key={t} className="px-2.5 py-1 rounded-full text-[0.6rem] font-['Space_Mono']"
                            style={{ background: `${project.color}10`, color: project.color, border: `1px solid ${project.color}22` }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    {/* Browser right */}
                    <div className="md:w-3/5 p-5 md:p-7"
                      style={{ background: `radial-gradient(ellipse at 70% 50%, ${project.color}05, transparent 70%)`, borderLeft: "1px solid var(--border-faint)" }}>
                      <BrowserMockup color={project.color} rows={4} wide />
                    </div>
                  </div>
                ) : isMed ? (
                  /* ── MEDIUM 2-COL ── */
                  <div className="flex flex-col sm:flex-row gap-0">
                    {/* Browser top/left */}
                    <div className="sm:w-1/2 p-5"
                      style={{ background: `radial-gradient(ellipse at 50% 20%, ${project.color}06, transparent 60%)` }}>
                      <BrowserMockup color={project.color} rows={3} />
                    </div>
                    {/* Details right */}
                    <div className="sm:w-1/2 p-5 sm:p-6 flex flex-col justify-center"
                      style={{ borderLeft: "1px solid var(--border-faint)" }}>
                      <span className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-wider mb-2 block"
                        style={{ color: project.color }}>{project.category}</span>
                      <h3 className="font-['Syne'] font-bold text-lg text-white mb-2 leading-snug group-hover:text-[#38bdf8] transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-xs leading-relaxed mb-4"
                        style={{ color: "var(--text-muted)", display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                        {project.description}
                      </p>
                      <div className="font-['Space_Mono'] text-[0.55rem] px-2.5 py-1 rounded-full w-fit mb-3"
                        style={{ color: project.color, background: `${project.color}12`, border: `1px solid ${project.color}25` }}>
                        {project.impact}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.features.map((f) => (
                          <div key={f} className="flex items-center gap-1 text-[0.6rem]" style={{ color: "var(--text-sec)" }}>
                            <span style={{ color: project.color }}>✓</span> {f}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ── SMALL 1-COL ── */
                  <div className="p-5">
                    <div className="mb-4"
                      style={{ background: `radial-gradient(ellipse at 50% 0%, ${project.color}08, transparent 70%)` }}>
                      <BrowserMockup color={project.color} rows={2} />
                    </div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <span className="font-['Space_Mono'] text-[0.55rem] uppercase tracking-wider block mb-1"
                          style={{ color: project.color }}>{project.category}</span>
                        <h3 className="font-['Syne'] font-bold text-base text-white leading-snug group-hover:text-[#38bdf8] transition-colors">
                          {project.name}
                        </h3>
                      </div>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                        style={{ background: `${project.color}15`, border: `1px solid ${project.color}25` }}>
                        {project.icon}
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed mb-3"
                      style={{ color: "var(--text-dim)", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {project.description}
                    </p>
                    <div className="font-['Space_Mono'] text-[0.55rem] px-2.5 py-1 rounded-full w-fit mb-3"
                      style={{ color: project.color, background: `${project.color}10`, border: `1px solid ${project.color}20` }}>
                      {project.impact}
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-3"
                      style={{ borderTop: "1px solid var(--border-faint)" }}>
                      {project.technologies.slice(0, 3).map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded-full text-[0.55rem] font-['Space_Mono']"
                          style={{ background: `${project.color}10`, color: project.color, border: `1px solid ${project.color}20` }}>
                          {t}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-0.5 rounded-full text-[0.55rem] font-['Space_Mono']"
                          style={{ color: "var(--text-dim)", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}>
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ── stats bar ── */}
        <div className="mt-14 rounded-2xl overflow-hidden"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/[0.05]">
            {STATS.map((s) => (
              <div key={s.label} className="text-center py-7 px-4 group transition-colors hover:bg-white/[0.02]">
                <div className="font-['Syne'] font-black text-3xl mb-1.5"
                  style={{
                    background: `linear-gradient(135deg,${s.color},${s.color}70)`,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  }}>
                  {s.value}
                </div>
                <div className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-widest" style={{ color: "var(--text-dim)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
