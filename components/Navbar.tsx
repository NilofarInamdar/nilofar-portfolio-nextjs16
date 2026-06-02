"use client";
import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";

const links = ["About", "Skills", "Experience", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}
      style={scrolled ? {
        background: "var(--nav-bg)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid var(--border)",
      } : {}}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a
          href="#about"
          className="font-['Syne'] font-black text-2xl tracking-widest gradient-text hover:scale-105 transition-transform"
        >
          NI.
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                onClick={() => setActive(l)}
                className={`text-xs tracking-[2px] uppercase font-['Space_Mono'] transition-all duration-200 relative group ${
                  active === l ? "text-[#38bdf8]" : "hover:text-[#38bdf8]"
                }`}
                style={{ color: active === l ? "#38bdf8" : "var(--text-muted)" }}
              >
                {l}
                <span className={`absolute -bottom-2 left-0 h-0.5 bg-linear-to-r from-[#38bdf8] to-[#818cf8] transition-all duration-300 ${
                  active === l ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-['Syne'] font-bold tracking-widest uppercase text-black rounded-xl transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
            style={{ background: "linear-gradient(135deg,#38bdf8,#0ea5e9)", boxShadow: "0 4px 20px rgba(56,189,248,0.3)" }}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile: toggle + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg"
            style={{ background: "rgba(56,189,248,0.1)" }}
          >
            <svg className="w-6 h-6 text-[#38bdf8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 p-6 space-y-4 transition-all"
          style={{ background: "var(--nav-bg)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--border)" }}>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}
              onClick={() => { setActive(l); setMobileMenuOpen(false); }}
              className="block text-sm tracking-[2px] uppercase font-['Space_Mono'] transition-colors hover:text-[#38bdf8]"
              style={{ color: active === l ? "#38bdf8" : "var(--text-muted)" }}>
              {l}
            </a>
          ))}
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}
            className="block text-center px-6 py-3 text-sm font-['Syne'] font-bold tracking-widest uppercase text-black rounded-xl"
            style={{ background: "linear-gradient(135deg,#38bdf8,#0ea5e9)", boxShadow: "0 4px 20px rgba(56,189,248,0.3)" }}>
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
