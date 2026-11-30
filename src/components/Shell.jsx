import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { about, experience, lab, profile } from "../content";

// A working mini-shell, not a picture of one. It boots itself (whoami, tree),
// then takes real commands that navigate the page. Typing during boot skips
// the animation. No focus is stolen on load; clicking the terminal focuses it.

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SECTIONS = ["about", "lab", "writing", "experience", "projects", "contact"];
const COMMANDS = ["help", "whoami", "ls", "cat", "experience", "open", "goto", "echo", "clear"];

const tree = [
  { line: "research/", dir: true },
  { line: "├── android/", dir: true },
  { line: "│   ├── webviews · intents · providers" },
  { line: "│   └── storage · networking · services" },
  { line: "├── native/", dir: true },
  { line: "│   ├── fuzzing", now: true },
  { line: "│   └── memory-corruption" },
  { line: "├── web+api/", dir: true },
  { line: "│   └── xxe · nosqli · authz · races" },
  { line: "└── reversing/", dir: true },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let uid = 0;

const Tree = () => (
  <div>
    {tree.map((t) => (
      <div key={t.line} className={t.dir ? "text-ink" : undefined}>
        {t.line}
        {t.now && <span className="ml-3 rounded bg-accent-dim px-1.5 py-0.5 text-[11px] text-accent">← current</span>}
      </div>
    ))}
  </div>
);

const Help = () => (
  <div className="space-y-1">
    {[
      ["help", "this list"],
      ["whoami", "who you are talking to"],
      ["ls", "sections of this site"],
      ["cat about.txt", "the short version of me"],
      ["cat contact.txt", "email & socials"],
      ["experience", "where I have worked"],
      ["open lab", "Low-Level Lab in a new tab"],
      ["goto <section>", "jump to a section (see ls)"],
      ["clear", "wipe the screen"],
    ].map(([cmd, what]) => (
      <div key={cmd}>
        <span className="text-accent">{cmd.padEnd(16)}</span>
        <span className="text-muted">{what}</span>
      </div>
    ))}
  </div>
);

const err = (msg, hint) => (
  <p>
    <span className="text-red-400">{msg}</span>
    {hint && <span className="text-muted"> — try help</span>}
  </p>
);

const LinkOut = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-line underline-offset-4 hover:decoration-accent">
    {children}
  </a>
);

function evaluate(text) {
  const [cmd, ...args] = text.split(/\s+/);
  switch (cmd) {
    case "help":
      return <Help />;
    case "whoami":
      return (
        <p>
          Onyedikachi Udeh · petec0x0 — security researcher &amp; software engineer. <span className="text-muted">Android, native code, web &amp; API.</span>
        </p>
      );
    case "ls":
      return <p className="text-ink">{SECTIONS.map((s) => `${s}/`).join("   ")}</p>;
    case "cat": {
      if (args[0] === "about.txt")
        return (
          <div className="space-y-2">
            {about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
        );
      if (args[0] === "contact.txt")
        return (
          <p className="space-x-3">
            <LinkOut href={`mailto:${profile.email}`} className="text-ink">
              {profile.email}
            </LinkOut>
            <LinkOut href={profile.links.github}>github</LinkOut>
            <LinkOut href={profile.links.linkedin}>linkedin</LinkOut>
            <LinkOut href={profile.links.medium}>medium</LinkOut>
            <LinkOut href={profile.links.x}>x</LinkOut>
          </p>
        );
      return err(`cat: ${args[0] || ""}: no such file`, true);
    }
    case "experience":
      return (
        <ul className="space-y-2">
          {experience.map((e) => (
            <li key={e.role}>
              <span className="text-accent">{e.period.padEnd(14)}</span>
              <span className="text-ink">{e.role}</span>
              <span className="text-muted"> · {e.org}</span>
            </li>
          ))}
        </ul>
      );
    case "open":
      if (args[0] === "lab")
        return (
          <p>
            Opening <LinkOut href={lab.url}>{lab.name}</LinkOut> in a new tab…
          </p>
        );
      return err(`open: unknown target: ${args[0] || ""}`, true);
    case "goto": {
      const target = (args[0] || "").replace(/^#/, "");
      const el = document.getElementById(target);
      if (!SECTIONS.includes(target) || !el) return err(`goto: no such section: ${target}`, true);
      el.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
      return <span className="text-muted">→ #{target}</span>;
    }
    case "echo":
      return <span className="text-soft">{args.join(" ")}</span>;
    case "exit":
      return <span className="text-muted">no exit from research. try goto contact</span>;
    case "sudo":
      return err("petec0x0 is not in the sudoers file. this incident will be reported.");
    default:
      return err(`sh: command not found: ${cmd}`, true);
  }
}

export default function Shell() {
  const [lines, setLines] = useState([]);
  const [typed, setTyped] = useState("");
  const [booted, setBooted] = useState(false);
  const [input, setInput] = useState("");
  const body = useRef(null);
  const field = useRef(null);
  const hist = useRef([]);
  const hIdx = useRef(-1);
  const skip = useRef(false);

  const put = (...nodes) => setLines((ls) => [...ls, ...nodes.map((node) => ({ id: ++uid, node }))]);
  const putCmd = (cmd) => put(<><span className="text-accent">$</span> <span className="text-soft">{cmd}</span></>);

  // Boot: type `tree ~/research`, print. Skippable by typing.
  useEffect(() => {
    let dead = false;
    setLines([]);
    setTyped("");
    const wait = (ms) => sleep(skip.current || reduced() ? 0 : ms);

    async function typeCmd(cmd) {
      if (skip.current || reduced()) return putCmd(cmd);
      for (let i = 1; i <= cmd.length && !dead; i++) {
        setTyped(cmd.slice(0, i));
        await sleep(18);
      }
      if (dead) return;
      setTyped("");
      putCmd(cmd);
    }

    (async () => {
      await wait(300);
      if (dead) return;
      await typeCmd("tree ~/research");
      if (dead) return;
      put(<Tree />);
      await wait(150);
      if (!dead) setBooted(true);
    })();
    return () => {
      dead = true;
    };
  }, []);

  // Keep the newest line visible.
  useLayoutEffect(() => {
    const el = body.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, typed, booted]);

  const exec = (raw) => {
    const text = raw.trim();
    if (!text) return;
    hist.current.push(text);
    hIdx.current = -1;
    if (text === "clear") return setLines([]);
    putCmd(text);
    put(evaluate(text));
  };

  const onKey = (e) => {
    if (!booted) {
      skip.current = true;
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const h = hist.current;
      if (!h.length) return;
      hIdx.current = (hIdx.current < 0 ? h.length : hIdx.current) - 1;
      setInput(h[Math.max(0, hIdx.current)]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const h = hist.current;
      if (hIdx.current < 0) return;
      hIdx.current += 1;
      setInput(hIdx.current >= h.length ? ((hIdx.current = -1), "") : h[hIdx.current]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const m = COMMANDS.filter((c) => c.startsWith(input));
      if (m.length === 1) setInput(`${m[0]} `);
    }
  };

  return (
    <figure
      className="rounded-xl border border-line bg-surface/80 shadow-2xl shadow-black/40 backdrop-blur"
      onClick={() => field.current?.focus()}
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="ml-3 font-mono text-xs text-muted">sh — ~/research</span>
      </div>

      <div
        ref={body}
        role="log"
        aria-label="Site terminal"
        className="h-[336px] overflow-y-auto px-5 py-5 font-mono text-[12.5px] leading-6 text-soft sm:text-[13px]"
      >
        {lines.map((l) => (
          <div key={l.id} className="whitespace-pre-wrap break-words">
            {l.node}
          </div>
        ))}
        {!booted && (
          <div className={reduced() ? "invisible" : "cursor"}>
            <span className="text-accent">$</span> {typed}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!booted) return (skip.current = true);
          exec(input);
          setInput("");
        }}
        className="flex items-center gap-2 border-t border-line px-5 py-3 font-mono text-[13px]"
      >
        <span className="text-accent" aria-hidden>
          $
        </span>
        <input
          ref={field}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          readOnly={!booted}
          aria-label="Terminal — type help for commands"
          placeholder={booted ? "try help" : "click and type a command…"}
          autoComplete="off"
          spellCheck="false"
          className="min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-muted/70"
          style={{ caretColor: "var(--color-accent)" }}
        />
      </form>
    </figure>
  );
}
