"use client";
import { useEffect, useRef, useState } from "react";

const techBadges = [
  { name: "React.js", color: "#38bdf8" },
  { name: "Node.js", color: "#34d399" },
  { name: "AWS", color: "#fb923c" },
  { name: "TypeScript", color: "#818cf8" },
  { name: "React Native", color: "#f472b6" },
  { name: "DevOps", color: "#a78bfa" }
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let W = 0, H = 0;
    interface Pt { x: number; y: number; vx: number; vy: number; r: number }
    let pts: Pt[] = [];

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      pts = Array.from({ length: 80 }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
      }));
    };

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      pts.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(56,189,248,0.5)"; ctx.fill();
      });
      pts.forEach((a, i) => pts.slice(i + 1).forEach((b) => {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(56,189,248,${0.15 * (1 - d / 120)})`;
          ctx.lineWidth = 0.8; ctx.stroke();
        }
      }));
      raf = requestAnimationFrame(draw);
    };

    resize(); draw();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section id="about" className="relative min-h-screen flex items-center overflow-hidden" onMouseMove={handleMouseMove}>
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />


      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left Content */}
        <div className="space-y-8">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border backdrop-blur-sm"
            style={{
              background: "rgba(56,189,248,0.1)",
              borderColor: "rgba(56,189,248,0.3)"
            }}>
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34d399] opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#34d399]" />
            </span>
            <span className="font-['Space_Mono'] text-xs tracking-[3px] uppercase text-[#38bdf8]">Available for opportunities</span>
          </div>

          {/* Name */}
          <div>
            <h1 className="font-['Syne'] font-black leading-[1.05] tracking-tight" style={{ fontSize: "clamp(3rem,7vw,5.5rem)" }}>
              <span className="block text-white">Nilofar</span>
              <span className="block gradient-text">Inamdar</span>
            </h1>
            <div className="flex items-center gap-3 mt-4">
              <div className="h-px flex-1 bg-gradient-to-r from-[#38bdf8] to-transparent" />
              <p className="font-['Space_Mono'] text-sm tracking-wide" style={{ color: "var(--text-sec)" }}>
                Full Stack Developer
              </p>
              <div className="h-px flex-1 bg-gradient-to-l from-[#38bdf8] to-transparent" />
            </div>
          </div>

          {/* Description */}
          <p className="leading-relaxed text-lg max-w-xl" style={{ color: "var(--text-sec)" }}>
            Building scalable web & mobile applications with <span className="text-[#38bdf8] font-semibold">React</span>, <span className="text-[#34d399] font-semibold">Node.js</span>, and <span className="text-[#fb923c] font-semibold">AWS</span>. 
            3+ years of experience delivering production-ready solutions.
          </p>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-3">
            {techBadges.map((tech) => (
              <span
                key={tech.name}
                className="px-4 py-2 rounded-full text-sm font-['Space_Mono'] transition-all hover:scale-110 hover:-translate-y-1"
                style={{
                  background: `${tech.color}15`,
                  color: tech.color,
                  border: `1px solid ${tech.color}30`,
                  boxShadow: `0 4px 15px ${tech.color}20`
                }}
              >
                {tech.name}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a href="#contact"
              className="group relative px-8 py-4 rounded-xl font-['Syne'] font-bold text-sm tracking-widest uppercase overflow-hidden transition-all hover:scale-105 hover:-translate-y-1"
              style={{
                background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
                boxShadow: "0 8px 30px rgba(56,189,248,0.4)"
              }}
            >
              <span className="relative z-10 text-black">Let's Connect</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a href="#experience"
              className="px-8 py-4 rounded-xl font-['Syne'] font-bold text-sm tracking-widest uppercase border-2 border-[#38bdf8]/30 text-[#38bdf8] transition-all hover:bg-[#38bdf8]/10 hover:scale-105 hover:-translate-y-1"
            >
              View Projects
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8">
            {[
              { value: "3.4+", label: "Years Experience" },
              { value: "10+", label: "Projects Built" },
              { value: "50K+", label: "Users Served" }
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 rounded-2xl transition-all hover:scale-105"
                style={{
                  background: "var(--card)",
                  border: "1px solid rgba(56, 189, 248, 0.15)",
                  backdropFilter: "blur(10px)"
                }}
              >
                <div className="font-['Syne'] font-black text-3xl gradient-text mb-2">{stat.value}</div>
                <div className="font-['Space_Mono'] text-[0.65rem] uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Avatar */}
        <div className="flex justify-center items-center relative">
          <div className="relative animate-float">
            {/* Main avatar container */}
            <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full">
              {/* Spinning gradient border */}
              <div className="absolute inset-0 rounded-full animate-spin-slow"
                style={{
                  background: "conic-gradient(from 0deg, #38bdf8, #818cf8, #34d399, #fb923c, #38bdf8)",
                  padding: "4px"
                }}>
                <div className="w-full h-full rounded-full" style={{ background: "var(--bg)" }} />
              </div>

              {/* Inner content */}
              <div className="absolute inset-2 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, var(--bg2), var(--bg2))" }}>
                <div className="text-center">
                  <span className="font-['Syne'] font-black text-8xl gradient-text block">NI</span>
                  <p className="font-['Space_Mono'] text-xs mt-2 tracking-widest uppercase" style={{ color: "var(--text-sec)" }}>Full Stack Dev</p>
                </div>
              </div>

              {/* Floating tech badges around avatar */}
              {techBadges.map((tech, i) => (
                <div
                  key={tech.name}
                  className="absolute px-3 py-1.5 rounded-full text-xs font-['Space_Mono'] whitespace-nowrap animate-float"
                  style={{
                    background: "var(--card)",
                    border: `1px solid ${tech.color}40`,
                    color: tech.color,
                    animationDelay: `${i * 0.5}s`,
                    top: `${20 + (i % 3) * 30}%`,
                    left: `${i < 3 ? -10 : 110}%`,
                    transform: i < 3 ? "translateX(-100%)" : "translateX(0)"
                  }}
                >
                  {tech.name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        <span className="font-['Space_Mono'] text-[0.65rem] uppercase tracking-widest" style={{ color: "var(--text-muted)" }}>Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-[#38bdf8]/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-[#38bdf8] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
