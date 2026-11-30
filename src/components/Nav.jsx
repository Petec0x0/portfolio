import { useEffect, useState } from "react";
import { profile } from "../content";

const items = [
  ["About", "#about"],
  ["Lab", "#lab"],
  ["Writing", "#writing"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // The last section whose top has passed under the header is the active one.
      let current = "";
      for (const [, href] of items) {
        const el = document.getElementById(href.slice(1));
        if (el && el.getBoundingClientRect().top <= 130) current = href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="font-mono text-sm text-ink" onClick={() => setOpen(false)}>
          <span className="text-accent">~/</span>
          {profile.handle}
        </a>

        <nav className="hidden md:block" aria-label="Primary">
          <ul className="flex gap-7 text-sm">
            {items.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  aria-current={active === href ? "true" : undefined}
                  className={`relative inline-block py-1 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-accent after:transition-transform after:duration-300 ${
                    active === href
                      ? "text-ink after:scale-x-100"
                      : "text-soft after:scale-x-0 hover:text-ink hover:after:scale-x-100"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          className="-mr-2 p-2 text-soft md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-line md:hidden" aria-label="Mobile">
          <ul className="container-x flex flex-col py-3">
            {items.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block py-3 text-soft hover:text-ink">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
