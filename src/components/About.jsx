import { about, focus, education } from "../content";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-2xl space-y-4 leading-relaxed text-soft">
        {about.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
      </div>

      <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
        {focus.map((f) => (
          <article key={f.title} className="bg-surface p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold">{f.title}</h3>
              {f.current && (
                <span className="rounded-full bg-accent-dim px-2 py-0.5 font-mono text-[11px] text-accent">current</span>
              )}
            </div>
            <p className="mt-1.5 text-sm text-soft">{f.body}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {f.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted">{education}</p>
    </Section>
  );
}
