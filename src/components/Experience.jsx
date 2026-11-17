import { experience, earlierWork } from "../content";
import { GitHub } from "./Icons";
import Section from "./Section";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ul className="divide-y divide-line">
        {experience.map((e, i) => (
          <li key={e.role} className="grid gap-1 py-5 first:pt-0 sm:grid-cols-[110px_1fr] sm:gap-6">
            <span className="pt-0.5 font-mono text-xs text-muted">{e.period}</span>
            <div>
              <p className={i === 0 ? "font-medium text-ink" : "font-medium text-soft"}>
                {e.role} <span className="font-normal text-muted">· {e.org}</span>
              </p>
              <p className="mt-1 text-sm text-muted">{e.summary}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function EarlierWork() {
  return (
    <Section id="projects" title="Earlier projects">
      <p className="mb-6 text-sm text-muted">From my software development days.</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {earlierWork.map((p) => (
          <li key={p.name}>
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-xl border border-line p-4 transition-colors hover:bg-surface"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium transition-colors group-hover:text-accent">{p.name}</span>
                <GitHub width={15} height={15} className="text-muted" />
              </div>
              <span className="mt-1 text-sm text-soft">{p.desc}</span>
              <span className="mt-2 font-mono text-[11px] text-muted">{p.stack}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
