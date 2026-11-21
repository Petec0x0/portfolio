import avatar from "../assets/avatar.jpg";
import { profile } from "../content";
import { GitHub, LinkedIn, Medium, X } from "./Icons";

const tree = [
  ["research/", "dir"],
  ["├── android/", "dir"],
  ["│   ├── webviews · intents · providers", ""],
  ["│   └── storage · networking · services", ""],
  ["├── native/", "dir"],
  ["│   ├── fuzzing", "now"],
  ["│   └── memory-corruption", ""],
  ["├── web+api/", "dir"],
  ["│   └── xxe · nosqli · authz · races", ""],
  ["└── reversing/", "dir"],
];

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
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <img
            src={avatar}
            alt="Onyedikachi Udeh"
            width="88"
            height="88"
            className="mb-8 h-22 w-22 rounded-full border border-line object-cover"
          />
          <h1 className="text-4xl font-semibold tracking-tight text-ink sm:text-6xl">{profile.name}</h1>
          <p className="mt-4 max-w-lg text-lg text-soft sm:text-xl">
            Security researcher and software engineer.
          </p>
          <p className="mt-4 max-w-lg leading-relaxed text-muted">
            Independent bug bounty hunter focused on Android app security, now going deeper into native code, fuzzing and
            exploitation.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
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

        <figure className="rounded-xl border border-line bg-surface/80 shadow-2xl shadow-black/40 backdrop-blur">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="ml-3 font-mono text-xs text-muted">tree ~/research</span>
          </div>
          <pre className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-6 text-soft sm:text-[13px]">
            {tree.map(([line, kind]) => (
              <div key={line} className={kind === "dir" ? "text-ink" : ""}>
                {line}
                {kind === "now" && (
                  <span className="ml-3 rounded bg-accent-dim px-1.5 py-0.5 text-[11px] text-accent">← current</span>
                )}
              </div>
            ))}
            <div className="mt-3 text-muted">
              <span className="text-accent">$</span> <span className="cursor" />
            </div>
          </pre>
        </figure>
      </div>
    </section>
  );
}
