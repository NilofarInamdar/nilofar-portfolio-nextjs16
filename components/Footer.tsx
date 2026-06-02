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
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const navLinks = ["About", "Skills", "Experience", "Projects", "Contact"];

const socials = [
  { label: "GitHub", Icon: GithubIcon, href: "https://github.com/NilofarInamdar/", color: "var(--text)" },
  { label: "LinkedIn", Icon: LinkedinIcon, href: "https://www.linkedin.com/in/nilofar-inamdar-698693259/", color: "#0a66c2" },
  { label: "Email", Icon: MailIcon, href: "mailto:nilofarinamdar94064@gmail.com", color: "#38bdf8" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-16 pb-8">
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, var(--bg), var(--bg), transparent)" }} />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-150 h-48 bg-[#38bdf8] rounded-full blur-[200px] opacity-[0.04]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Top divider */}
        <div className="h-px mb-12 bg-linear-to-r from-transparent via-[#38bdf8]/20 to-transparent" />

        {/* Main row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">

          {/* Brand */}
          <div>
            <a href="#about" className="font-['Syne'] font-black text-3xl gradient-text hover:scale-105 transition-transform inline-block mb-2">
              NI.
            </a>
            <p className="font-['Space_Mono'] text-[0.65rem] uppercase tracking-widest mb-4" style={{ color: "var(--text-dim)" }}>
              Full Stack Developer
            </p>
            <p className="text-xs leading-relaxed max-w-xs" style={{ color: "var(--text-dim)" }}>
              Building scalable web &amp; mobile applications with React, Node.js, and AWS.
              Based in Navi Mumbai · Open to remote.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-widest mb-5" style={{ color: "var(--text-dimmer)" }}>Navigation</p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="font-['Space_Mono'] text-xs hover:text-[#38bdf8] transition-colors duration-200 flex items-center gap-2 group" style={{ color: "var(--text-dim)" }}
                  >
                    <span className="w-3 h-px bg-[#1e3a5f] group-hover:bg-[#38bdf8] group-hover:w-5 transition-all duration-200" />
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <p className="font-['Space_Mono'] text-[0.6rem] uppercase tracking-widest mb-5" style={{ color: "var(--text-dimmer)" }}>Connect</p>
            <div className="space-y-3 mb-6">
              <a href="mailto:nilofarinamdar94064@gmail.com"
                className="block font-['Space_Mono'] text-xs hover:text-[#38bdf8] transition-colors truncate" style={{ color: "var(--text-dim)" }}>
                nilofarinamdar94064@gmail.com
              </a>
              <a href="tel:+919011851420"
                className="block font-['Space_Mono'] text-xs hover:text-[#34d399] transition-colors" style={{ color: "var(--text-dim)" }}>
                +91 90118 51420
              </a>
              <p className="font-['Space_Mono'] text-xs" style={{ color: "var(--text-dimmer)" }}>Navi Mumbai, Maharashtra</p>
            </div>

            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map(({ label, Icon, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target={label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  title={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                  style={{ background: `${color}12`, border: `1px solid ${color}25`, color }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="h-px mb-8 bg-linear-to-r from-transparent via-white/5 to-transparent" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-['Space_Mono'] text-[0.6rem]" style={{ color: "var(--text-dimmer)" }}>
            Built with{" "}
            <span className="text-[#38bdf8]">Next.js 16</span> ·{" "}
            <span className="text-[#818cf8]">TypeScript</span> ·{" "}
            <span className="text-[#34d399]">Tailwind CSS</span>
          </p>
          <p className="font-['Space_Mono'] text-[0.6rem]" style={{ color: "var(--text-dimmer)" }}>
            Nilofar Firoj Inamdar &copy; 2025
          </p>
        </div>
      </div>
    </footer>
  );
}
