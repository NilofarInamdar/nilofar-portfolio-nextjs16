"use client";
import { useState, useEffect, useRef } from "react";

// ─── data ────────────────────────────────────────────────────────────────────

const marqueeItems = [
  { name: "React.js", color: "#38bdf8" },
  { name: "Node.js", color: "#34d399" },
  { name: "TypeScript", color: "#818cf8" },
  { name: "React Native", color: "#f472b6" },
  { name: "AWS Services", color: "#fb923c" },
  { name: "Docker", color: "#60a5fa" },
  { name: "Jenkins CI/CD", color: "#f97316" },
  { name: "MySQL", color: "#34d399" },
  { name: "Java", color: "#f97316" },
  { name: "Tailwind CSS", color: "#06b6d4" },
  { name: "Express.js", color: "#a78bfa" },
  { name: "Git / GitHub", color: "#f472b6" },
  { name: "Prisma ORM", color: "#818cf8" },
  { name: "JavaScript", color: "#fbbf24" },
  { name: "MS SQL Server", color: "#38bdf8" },
  { name: "HTML5 / CSS3", color: "#fb923c" },
];

const CATEGORIES = [
  {
    id: "frontend",
    title: "Frontend Development",
    short: "Frontend",
    icon: "🎨",
    color: "#38bdf8",
    desc: "Modern web & mobile interfaces with cutting-edge frameworks",
    skills: [
      { name: "React.js", level: 95 },
      { name: "React Native", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "JavaScript", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML5 / CSS3", level: 95 },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    short: "Backend",
    icon: "⚙️",
    color: "#34d399",
    desc: "Scalable server-side systems and RESTful API design",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "Prisma ORM", level: 80 },
    ],
  },
  {
    id: "database",
    title: "Database & Cloud",
    short: "DB & Cloud",
    icon: "☁️",
    color: "#fb923c",
    desc: "Data management, cloud infra and distributed architecture",
    skills: [
      { name: "MS SQL Server", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "AWS Services", level: 75 },
      { name: "Cloud Architecture", level: 70 },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    short: "DevOps",
    icon: "🔧",
    color: "#818cf8",
    desc: "CI/CD pipelines, containerisation and developer tooling",
    skills: [
      { name: "Jenkins CI/CD", level: 85 },
      { name: "Git / GitHub", level: 90 },
      { name: "Docker", level: 70 },
      { name: "VS Code", level: 95 },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    short: "Languages",
    icon: "💻",
    color: "#f472b6",
    desc: "Multi-paradigm programming language expertise",
    skills: [
      { name: "Java", level: 80 },
      { name: "C Programming", level: 75 },
      { name: "Python", level: 65 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    id: "soft",
    title: "Soft Skills",
    short: "Soft Skills",
    icon: "🤝",
    color: "#a78bfa",
    desc: "Leadership, collaboration and agile delivery",
    skills: [
      { name: "Remote Collaboration", level: 95 },
      { name: "Problem Solving", level: 90 },
      { name: "Team Leadership", level: 80 },
      { name: "Agile / Scrum", level: 85 },
    ],
  },
];

// ─── helpers ─────────────────────────────────────────────────────────────────

function badge(level: number): { text: string; color: string } {
  if (level >= 90) return { text: "Expert", color: "#34d399" };
  if (level >= 80) return { text: "Advanced", color: "#38bdf8" };
  if (level >= 70) return { text: "Proficient", color: "#fb923c" };
  return { text: "Learning", color: "#a78bfa" };
}

// ─── hooks ───────────────────────────────────────────────────────────────────

function useCountUp(target: number, duration: number, active: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let t0: number | null = null;
    const tick = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, active]);
  return val;
}

// ─── sub-components ───────────────────────────────────────────────────────────

function StatCard({
  value,
  suffix,
  label,
  color,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  color: string;
  active: boolean;
}) {
  const count = useCountUp(value, 1800, active);
  return (
    <div
      className="relative text-center px-6 py-7 rounded-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-1 overflow-hidden group"
      style={{
        background: "var(--card)",
        border: `1px solid ${color}18`,
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.border = `1px solid ${color}45`;
        el.style.boxShadow = `0 12px 40px ${color}12`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.border = `1px solid ${color}18`;
        el.style.boxShadow = "none";
      }}
    >
      {/* top glow */}
      <div
        className="absolute top-0 left-1/4 right-1/4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />
      <div
        className="font-['Syne'] font-black text-3xl md:text-4xl tabular-nums"
        style={{
          background: `linear-gradient(135deg, ${color}, ${color}80)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {count}
        {suffix}
      </div>
      <div className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-widest mt-2" style={{ color: "var(--text-dim)" }}>
        {label}
      </div>
    </div>
  );
}

function SkillRing({
  name,
  level,
  color,
  animate,
  delay,
  tabId,
}: {
  name: string;
  level: number;
  color: string;
  animate: boolean;
  delay: number;
  tabId: string;
}) {
  const SIZE = 100;
  const R = SIZE / 2 - 9;
  const C = 2 * Math.PI * R;
  const dashOffset = C - (level / 100) * C;
  const b = badge(level);
  const gradId = `rg-${tabId}-${name.replace(/[^a-z0-9]/gi, "")}`;

  const [show, setShow] = useState(false);
  useEffect(() => {
    setShow(false);
    if (animate) {
      const t = setTimeout(() => setShow(true), delay);
      return () => clearTimeout(t);
    }
  }, [animate, delay]);

  return (
    <div
      className="flex flex-col items-center gap-3 p-4 rounded-2xl transition-all duration-300 cursor-default select-none"
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "translateY(-5px) scale(1.04)";
        el.style.border = `1px solid ${color}40`;
        el.style.boxShadow = `0 16px 40px ${color}18`;
        el.style.background = "var(--card)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.transform = "";
        el.style.border = "1px solid var(--border)";
        el.style.boxShadow = "none";
        el.style.background = "var(--card)";
      }}
    >
      {/* SVG ring */}
      <div className="relative" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} style={{ transform: "rotate(-90deg)" }}>
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color} />
              <stop offset="100%" stopColor={`${color}70`} />
            </linearGradient>
          </defs>
          {/* Track */}
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6"
          />
          {/* Glow bloom */}
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none" stroke={color} strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={show ? dashOffset : C}
            opacity="0.15"
            style={{ transition: `stroke-dashoffset 1.6s ease ${delay}ms` }}
          />
          {/* Main arc */}
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={show ? dashOffset : C}
            style={{
              transition: `stroke-dashoffset 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}ms`,
              filter: `drop-shadow(0 0 7px ${color}90)`,
            }}
          />
        </svg>
        {/* Center label */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="font-['Syne'] font-black text-sm leading-none"
            style={{ color }}
          >
            {level}%
          </span>
        </div>
      </div>

      {/* Name + badge */}
      <div className="text-center space-y-1.5">
        <p className="font-['Space_Mono'] text-[11px] leading-tight" style={{ color: "var(--text)" }}>
          {name}
        </p>
        <span
          className="inline-block font-['Space_Mono'] text-[9px] px-2 py-0.5 rounded-full"
          style={{
            color: b.color,
            background: `${b.color}12`,
            border: `1px solid ${b.color}25`,
          }}
        >
          {b.text}
        </span>
      </div>
    </div>
  );
}

// ─── main ─────────────────────────────────────────────────────────────────────

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend");
  const [statsActive, setStatsActive] = useState(false);
  const [ringAnimate, setRingAnimate] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStatsActive(true);
          setTimeout(() => setRingAnimate(true), 350);
        }
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const switchTab = (id: string) => {
    if (id === activeTab) return;
    setRingAnimate(false);
    setActiveTab(id);
    setTimeout(() => setRingAnimate(true), 80);
  };

  const active = CATEGORIES.find((c) => c.id === activeTab)!;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-28 relative overflow-hidden"
    >
      {/* ── backgrounds ── */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, var(--bg), var(--bg2), var(--bg))" }} />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/3 w-[800px] h-[600px] rounded-full blur-[320px]"
          style={{ background: `${active.color}`, opacity: 0.03, transition: "background 0.8s ease" }} />
        <div className="absolute -bottom-40 right-1/4 w-[700px] h-[500px] bg-[#a78bfa] rounded-full blur-[300px] opacity-[0.03]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* ── section header ── */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 mb-5 px-5 py-2 rounded-full"
            style={{
              background: "rgba(56,189,248,0.07)",
              border: "1px solid rgba(56,189,248,0.2)",
            }}
          >
            <span className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
            <span className="font-['Space_Mono'] text-xs tracking-[3px] uppercase text-[#38bdf8]">
              Technical Expertise
            </span>
          </div>
          <h2 className="font-['Syne'] font-black leading-tight text-white mb-5"
            style={{ fontSize: "clamp(2.8rem,6vw,4.5rem)" }}>
            Skills &{" "}
            <span className="gradient-text">Technologies</span>
          </h2>
          <p className="max-w-xl mx-auto text-sm md:text-base leading-relaxed" style={{ color: "var(--text-sec)" }}>
            Production-proven across full-stack development, cloud infrastructure,
            and modern DevOps — 3.4 years of real-world delivery.
          </p>
        </div>

        {/* ── stats row ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          <StatCard value={15} suffix="+" label="Technologies" color="#38bdf8" active={statsActive} />
          <StatCard value={3} suffix=".4yr" label="Experience" color="#34d399" active={statsActive} />
          <StatCard value={6} suffix="+" label="Projects Delivered" color="#fb923c" active={statsActive} />
          <StatCard value={100} suffix="%" label="Commitment" color="#a78bfa" active={statsActive} />
        </div>

        {/* ── marquee ── */}
        <div className="relative mb-14 overflow-hidden py-1">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10"
            style={{ background: "linear-gradient(90deg, var(--bg2) 0%, transparent 100%)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10"
            style={{ background: "linear-gradient(-90deg, var(--bg2) 0%, transparent 100%)" }} />
          <div className="flex gap-3 animate-marquee whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((tech, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-['Space_Mono'] shrink-0"
                style={{
                  background: `${tech.color}10`,
                  border: `1px solid ${tech.color}30`,
                  color: tech.color,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: tech.color }} />
                {tech.name}
              </span>
            ))}
          </div>
        </div>

        {/* ── category tabs ── */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => switchTab(cat.id)}
                className="relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-['Space_Mono'] text-xs tracking-wide transition-all duration-300 hover:scale-105"
                style={{
                  background: isActive ? `${cat.color}15` : "rgba(255,255,255,0.03)",
                  border: `1px solid ${isActive ? `${cat.color}50` : "rgba(255,255,255,0.07)"}`,
                  color: isActive ? cat.color : "var(--text-muted)",
                  boxShadow: isActive
                    ? `0 0 24px ${cat.color}20, inset 0 1px 0 ${cat.color}15`
                    : "none",
                }}
              >
                <span>{cat.icon}</span>
                <span>{cat.short}</span>
              </button>
            );
          })}
        </div>

        {/* ── active category panel ── */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{
            background: "var(--card)",
            border: `1px solid ${active.color}22`,
            boxShadow: `0 0 80px ${active.color}08`,
            backdropFilter: "blur(28px)",
            transition: "border-color 0.5s ease, box-shadow 0.5s ease",
          }}
        >
          {/* panel header */}
          <div
            className="flex flex-wrap items-center gap-4 px-6 py-5 md:px-8"
            style={{
              borderBottom: "1px solid rgba(255,255,255,0.05)",
              background: `linear-gradient(120deg, ${active.color}08 0%, transparent 55%)`,
              transition: "background 0.5s ease",
            }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
              style={{
                background: `${active.color}15`,
                border: `1px solid ${active.color}35`,
                boxShadow: `0 0 20px ${active.color}15`,
                transition: "all 0.5s ease",
              }}
            >
              {active.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-['Syne'] font-bold text-xl text-white">{active.title}</h3>
              <p className="font-['Space_Mono'] text-[11px] mt-1 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {active.desc}
              </p>
            </div>
            <div
              className="font-['Space_Mono'] text-xs px-3 py-1.5 rounded-full"
              style={{
                color: active.color,
                background: `${active.color}12`,
                border: `1px solid ${active.color}30`,
              }}
            >
              {active.skills.length} skills
            </div>
          </div>

          {/* rings grid */}
          <div
            className="p-6 md:p-8 grid gap-4"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(148px, 1fr))",
            }}
          >
            {active.skills.map((skill, i) => (
              <SkillRing
                key={`${activeTab}-${skill.name}`}
                name={skill.name}
                level={skill.level}
                color={active.color}
                animate={ringAnimate}
                delay={i * 110}
                tabId={activeTab}
              />
            ))}
          </div>

          {/* bottom strip: category overview dots */}
          <div
            className="px-6 md:px-8 py-4 flex items-center gap-3 flex-wrap"
            style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
          >
            <span className="font-['Space_Mono'] text-[10px] uppercase tracking-widest mr-2" style={{ color: "var(--text-dimmer)" }}>
              All categories
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => switchTab(cat.id)}
                title={cat.title}
                className="flex items-center gap-1.5 transition-all duration-200 hover:scale-110"
              >
                <span
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    background: cat.id === activeTab ? cat.color : "rgba(255,255,255,0.15)",
                    boxShadow: cat.id === activeTab ? `0 0 8px ${cat.color}` : "none",
                  }}
                />
                <span
                  className="font-['Space_Mono'] text-[10px] transition-colors duration-200"
                  style={{
                    color: cat.id === activeTab ? cat.color : "var(--text-dimmer)",
                  }}
                >
                  {cat.short}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ── legend ── */}
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {[
            { label: "Expert", range: "90–100%", color: "#34d399" },
            { label: "Advanced", range: "80–89%", color: "#38bdf8" },
            { label: "Proficient", range: "70–79%", color: "#fb923c" },
            { label: "Learning", range: "60–69%", color: "#a78bfa" },
          ].map((l) => (
            <div key={l.label} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />
              <span className="font-['Space_Mono'] text-[10px]" style={{ color: "var(--text-dimmer)" }}>
                {l.label}&nbsp;
                <span style={{ color: "var(--text-dimmer)" }}>({l.range})</span>
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
