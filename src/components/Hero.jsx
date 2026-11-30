import { useEffect, useRef } from "react";
import avatar from "../assets/avatar.jpg";
import { profile } from "../content";
import Shell from "./Shell";
import { GitHub, LinkedIn, Medium, X } from "./Icons";

export function Socials({ className = "" }) {
  const links = [
    ["GitHub", profile.links.github, GitHub],
    ["LinkedIn", profile.links.linkedin, LinkedIn],
    ["Medium", profile.links.medium, Medium],
    ["X", profile.links.x, X],
  ];
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {links.map(([label, href, Icon]) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className="grid h-10 w-10 place-items-center rounded-lg text-muted transition-colors hover:bg-raised hover:text-ink"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Hero() {
  const root = useRef(null);

  // A soft amber glow follows the pointer across the hero grid.
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    if (!el) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--gx", `${e.clientX - r.left}px`);
      el.style.setProperty("--gy", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <section id="top" ref={root} className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <img
            src={avatar}
            alt="Onyedikachi Udeh"
            width="88"
            height="88"
            className="rise mb-8 h-22 w-22 rounded-full border border-line object-cover"
          />
          <h1 className="rise text-4xl font-semibold tracking-tight text-ink sm:text-6xl" style={{ animationDelay: "0.08s" }}>
            {profile.name}
          </h1>
          <p className="rise mt-4 max-w-lg text-lg text-soft sm:text-xl" style={{ animationDelay: "0.16s" }}>
            Security researcher and software engineer.
          </p>
          <p className="rise mt-4 max-w-lg leading-relaxed text-muted" style={{ animationDelay: "0.24s" }}>
            Independent bug bounty hunter focused on Android app security, now going deeper into native code, fuzzing and
            exploitation.
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.32s" }}>
            <a
              href="#writing"
              className="rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg transition hover:brightness-110"
            >
              Read my writing
            </a>
            <a
              href="#lab"
              className="rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-ink transition hover:border-soft"
            >
              Low-Level Lab
            </a>
            <Socials className="ml-1" />
          </div>
        </div>

        <div className="rise" style={{ animationDelay: "0.2s" }}>
          <Shell />
        </div>
      </div>
    </section>
  );
}
