"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" onClick={() => setOpen(false)} aria-label="Setare Studio home"><img className="header-logo" src="/setare-logo.png" alt="Setare Studio" /></Link>
      <nav className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
        <Link href="/work" onClick={() => setOpen(false)}>Work <sup>01</sup></Link>
        <Link href="/about" onClick={() => setOpen(false)}>About <sup>02</sup></Link>
        <Link href="/enquire" onClick={() => setOpen(false)}>Enquire <sup>03</sup></Link>
      </nav>
      <button className="nav-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu"><span /><span /></button>
    </header>
  );
}

export function PoppyTrail() {
  const ref = useRef(null);

  useEffect(() => {
    // Only on devices with a mouse or trackpad (not phones/tablets)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const el = ref.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = reduceMotion ? 1 : 0.14; // lower = floatier drag
    let x = -1000, y = -1000, targetX = x, targetY = y, frame;

    const move = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      el.style.opacity = "1";
    };
    const hide = () => { el.style.opacity = "0"; };

    const tick = () => {
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", hide);
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", hide);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <img ref={ref} className="poppy-trail" src="/poppy-follow.png" alt="" aria-hidden="true" />;
}

export function SiteFooter() {
  return (
    <>
      <footer className="site-footer"><span>© 2026 Setare Studios</span><span>Flowers as a form of feeling</span><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a></footer>
      <PoppyTrail />
    </>
  );
}
