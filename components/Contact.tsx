"use client";
import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234C5.662 21.303 4.967 19.16 4.967 19.16c-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604C6.42 18.1 3.62 17.07 3.62 12.46c0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.5 11.5 0 0 1 12 6.846c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.625-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.7 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.61 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.18 6.18l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z" />
  </svg>
);

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const contactInfo = [
  { Icon: MailIcon, label: "Email", value: "nilofarinamdar94064@gmail.com", href: "mailto:nilofarinamdar94064@gmail.com", color: "#38bdf8" },
  { Icon: PhoneIcon, label: "Phone", value: "+91 90118 51420", href: "tel:+919011851420", color: "#34d399" },
  { Icon: LocationIcon, label: "Location", value: "Navi Mumbai, Maharashtra", href: null, color: "#fb923c" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const update = (k: keyof typeof form, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const submit = async () => {
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in name, email and message."); return;
    }
    setError(""); setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setError(data.error || "Something went wrong."); setStatus("error");
      }
    } catch {
      setError("Network error. Please try again."); setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, var(--bg), var(--bg2), var(--bg))" }} />
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-150 h-150 bg-[#34d399] rounded-full blur-[280px] opacity-[0.04]" />
        <div className="absolute bottom-0 left-1/4 w-125 h-100 bg-[#818cf8] rounded-full blur-[280px] opacity-[0.04]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-5 px-5 py-2 rounded-full"
            style={{ background: "rgba(56,189,248,0.07)", border: "1px solid rgba(56,189,248,0.2)" }}>
            <span className="w-2 h-2 rounded-full bg-[#38bdf8] animate-pulse" />
            <span className="font-['Space_Mono'] text-xs tracking-[3px] uppercase text-[#38bdf8]">Get In Touch</span>
          </div>
          <h2 className="font-['Syne'] font-black leading-tight text-white mb-5"
            style={{ fontSize: "clamp(2.8rem,6vw,4.5rem)" }}>
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="max-w-xl mx-auto text-sm md:text-base leading-relaxed" style={{ color: "var(--text-sec)" }}>
            Open to full-time roles, freelance projects, and remote opportunities.
            Let&apos;s build something great together.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          {/* ── Left: Contact Info ── */}
          <div className="md:col-span-2 space-y-4">

            {/* Available badge */}
            <div className="flex items-center gap-3 p-5 rounded-2xl"
              style={{ background: "rgba(52,211,153,0.07)", border: "1px solid rgba(52,211,153,0.2)" }}>
              <span className="relative flex h-3 w-3 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34d399] opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#34d399]" />
              </span>
              <div>
                <p className="font-['Space_Mono'] text-[0.6rem] text-[#34d399] uppercase tracking-widest mb-0.5">Currently Available</p>
                <p className="text-sm" style={{ color: "var(--text-sec)" }}>Open to <span className="text-[#34d399] font-semibold">Remote &amp; Onsite</span> roles</p>
              </div>
            </div>

            {/* Contact details */}
            {contactInfo.map(({ Icon, label, value, href, color }) => (
              <div key={label}
                className="group flex items-center gap-4 p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                style={{ background: "var(--card)", border: "1px solid var(--border)", backdropFilter: "blur(20px)" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.border = `1px solid ${color}35`;
                  el.style.boxShadow = `0 8px 30px ${color}10`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.border = "1px solid var(--border)";
                  el.style.boxShadow = "none";
                }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${color}15`, border: `1px solid ${color}30`, color }}>
                  <Icon />
                </div>
                <div className="min-w-0">
                  <p className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-widest mb-1" style={{ color }}>{label}</p>
                  {href ? (
                    <a href={href} className="text-sm hover:text-[#38bdf8] transition-colors truncate block" style={{ color: "var(--text-sec)" }}>{value}</a>
                  ) : (
                    <p className="text-sm truncate" style={{ color: "var(--text-sec)" }}>{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="p-5 rounded-2xl"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
              <p className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-widest mb-4" style={{ color: "var(--text-dim)" }}>Connect Online</p>
              <div className="flex gap-3">
                {[
                  { icon: <GithubIcon />, label: "GitHub", href: "https://github.com/NilofarInamdar/", color: "var(--text)" },
                  { icon: <LinkedinIcon />, label: "LinkedIn", href: "https://www.linkedin.com/in/nilofar-inamdar-698693259/", color: "#0a66c2" },
                ].map(({ icon, label, href, color }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-['Space_Mono'] transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                    style={{ background: `${color}12`, border: `1px solid ${color}25`, color }}
                  >
                    {icon}
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div className="md:col-span-3 rounded-3xl p-8"
            style={{ background: "var(--card)", border: "1px solid var(--border)", backdropFilter: "blur(24px)" }}>

            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
                <div className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
                  style={{ background: "rgba(52,211,153,0.12)", border: "2px solid rgba(52,211,153,0.3)" }}>
                  ✅
                </div>
                <div>
                  <h3 className="font-['Syne'] font-black text-2xl text-white mb-2">Message Sent!</h3>
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>I&apos;ll get back to you within 24 hours.</p>
                </div>
                <button onClick={() => setStatus("idle")}
                  className="mt-2 px-8 py-3 text-sm font-['Syne'] font-bold tracking-widest uppercase text-black rounded-xl transition-all hover:scale-105 hover:-translate-y-1"
                  style={{ background: "linear-gradient(135deg,#38bdf8,#0ea5e9)", boxShadow: "0 8px 30px rgba(56,189,248,0.3)" }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field label="Name" required>
                    <input
                      className="w-full px-4 py-3.5 rounded-xl text-sm placeholder:text-[#2d3f55] outline-none transition-all duration-200 focus:border-[#38bdf8]/50 focus:shadow-[0_0_20px_rgba(56,189,248,0.08)]"
                      style={{ background: "var(--input-bg)", border: "1px solid var(--input-border)", color: "var(--text)" }}
                      value={form.name} placeholder="Your name"
                      onChange={(e) => update("name", e.target.value)}
                    />
                  </Field>
                  <Field label="Email" required>
                    <input
                      type="email"
                      className="w-full px-4 py-3.5 rounded-xl text-sm placeholder:text-[#2d3f55] outline-none transition-all duration-200 focus:border-[#38bdf8]/50 focus:shadow-[0_0_20px_rgba(56,189,248,0.08)]"
                      style={{ background: "var(--input-bg)", border: "1px solid var(--input-border)", color: "var(--text)" }}
                      value={form.email} placeholder="your@email.com"
                      onChange={(e) => update("email", e.target.value)}
                    />
                  </Field>
                </div>

                <Field label="Subject">
                  <input
                    className="w-full px-4 py-3.5 rounded-xl text-sm placeholder:text-[#2d3f55] outline-none transition-all duration-200 focus:border-[#38bdf8]/50 focus:shadow-[0_0_20px_rgba(56,189,248,0.08)]"
                    style={{ background: "var(--input-bg)", border: "1px solid var(--input-border)", color: "var(--text)" }}
                    value={form.subject} placeholder="Job opportunity · Collaboration · Freelance..."
                    onChange={(e) => update("subject", e.target.value)}
                  />
                </Field>

                <Field label="Message" required>
                  <textarea
                    rows={6}
                    className="w-full px-4 py-3.5 rounded-xl text-sm placeholder:text-[#2d3f55] outline-none transition-all duration-200 focus:border-[#38bdf8]/50 focus:shadow-[0_0_20px_rgba(56,189,248,0.08)] resize-none"
                    style={{ background: "var(--input-bg)", border: "1px solid var(--input-border)", color: "var(--text)" }}
                    value={form.message} placeholder="Tell me about the opportunity or project..."
                    onChange={(e) => update("message", e.target.value)}
                  />
                </Field>

                {error && (
                  <p className="flex items-center gap-2 text-[#f87171] text-sm font-['Space_Mono'] p-3 rounded-xl"
                    style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)" }}>
                    <span>⚠</span> {error}
                  </p>
                )}

                <button
                  onClick={submit}
                  disabled={status === "sending"}
                  className="w-full py-4 font-['Syne'] font-black text-sm tracking-widest uppercase text-black rounded-xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 disabled:opacity-60 disabled:cursor-not-allowed relative overflow-hidden group"
                  style={{ background: "linear-gradient(135deg,#38bdf8,#0ea5e9)", boxShadow: "0 8px 30px rgba(56,189,248,0.3)" }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {status === "sending" ? (
                      <>
                        <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>Send Message <span className="transition-transform group-hover:translate-x-1">→</span></>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-white/15 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>

                <p className="text-center text-[11px] font-['Space_Mono']" style={{ color: "var(--text-dimmer)" }}>
                  Your message will be delivered directly to my inbox ✓
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block font-['Space_Mono'] text-[0.6rem] uppercase tracking-widest mb-2" style={{ color: "var(--text-dim)" }}>
        {label} {required && <span className="text-[#38bdf8]">*</span>}
      </label>
      {children}
    </div>
  );
}
