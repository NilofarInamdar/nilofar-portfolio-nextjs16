"use client";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    // hide on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let ringX = 0, ringY = 0;
    let dotX = 0, dotY = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      dotX = e.clientX;
      dotY = e.clientY;
      if (!visible) setVisible(true);

      // check if hovering a clickable element
      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const isClickable = !!el?.closest("a, button, [role='button'], input, textarea, select, label");
      setHovering(isClickable);
    };

    const onLeave = () => setVisible(false);
    const onDown  = () => setClicking(true);
    const onUp    = () => setClicking(false);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", () => setVisible(true));
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);

    // smooth ring follow
    const tick = () => {
      ringX += (dotX - ringX) * 0.12;
      ringY += (dotY - ringY) * 0.12;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform"
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: hovering ? "1.5px solid #38bdf8" : "1.5px solid rgba(56,189,248,0.6)",
          background: hovering ? "rgba(56,189,248,0.06)" : "transparent",
          opacity: visible ? 1 : 0,
          transform: "translate(-20px,-20px)",
          transition: "opacity 0.3s ease, width 0.2s ease, height 0.2s ease, border-color 0.2s ease, background 0.2s ease",
          scale: clicking ? "0.85" : hovering ? "1.3" : "1",
        }}
      />

      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform"
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: hovering ? "#38bdf8" : "rgba(56,189,248,0.9)",
          opacity: visible ? 1 : 0,
          transform: "translate(-4px,-4px)",
          transition: "opacity 0.3s ease, background 0.2s ease",
          scale: clicking ? "0.7" : "1",
          boxShadow: "0 0 8px rgba(56,189,248,0.8)",
        }}
      />
    </>
  );
}
