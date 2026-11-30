import { useEffect, useRef, useState } from "react";
import { lab } from "../content";
import { ArrowUpRight } from "./Icons";
import Section from "./Section";

// Counts a stat up from 0 the first time it scrolls into view.
function CountUp({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 900;
        const tick = (t) => {
          const p = Math.min(1, (t - start) / dur);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return (
    <dd ref={ref} className="font-mono text-2xl text-ink tabular-nums">
      {n}
    </dd>
  );
}

export default function Lab() {
  return (
    <Section id="lab" title="Project">
      <a
        href={lab.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent/50"
      >
        <div className="flex items-center gap-2 border-b border-line px-5 py-3 font-mono text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
          asmlab.petec0x0.me
          <ArrowUpRight className="ml-auto transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>

        <div className="grid gap-8 p-6 sm:p-7 lg:grid-cols-[1fr_auto]">
          <div>
            <h3 className="text-xl font-semibold transition-colors group-hover:text-accent">{lab.name}</h3>
            <p className="mt-1 text-ink">{lab.tagline}</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-soft">{lab.body}</p>
            <ul className="mt-5 space-y-2 text-sm text-soft">
              {lab.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-[0.6em] h-px w-2 shrink-0 bg-accent" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <dl className="flex gap-6 self-start lg:flex-col lg:gap-4 lg:border-l lg:border-line lg:pl-8">
            {lab.stats.map(([n, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <CountUp to={Number(n)} />
                <dd className="font-mono text-[11px] uppercase tracking-wider text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-4 sm:px-7">
          <span className="text-xs text-muted">{lab.credit}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
            Open the lab <ArrowUpRight />
          </span>
        </div>
      </a>
    </Section>
  );
}
