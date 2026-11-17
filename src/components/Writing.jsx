import { useEffect, useState } from "react";
import { profile } from "../content";
import { ArrowUpRight, Medium } from "./Icons";
import Section from "./Section";

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

function usePosts() {
  const [state, setState] = useState({ status: "loading", posts: [] });
  useEffect(() => {
    let alive = true;
    fetch("/api/medium")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => alive && setState({ status: "ready", posts: d.posts || [] }))
      .catch(() => alive && setState({ status: "error", posts: [] }));
    return () => {
      alive = false;
    };
  }, []);
  return state;
}

function PostRow({ post }) {
  return (
    <li>
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid gap-1 py-5 sm:grid-cols-[120px_1fr_auto] sm:gap-6"
      >
        <time dateTime={post.published} className="pt-0.5 font-mono text-xs text-muted">
          {fmt.format(new Date(post.published))}
        </time>
        <div>
          <h3 className="font-medium text-ink transition-colors group-hover:text-accent">{post.title}</h3>
          {post.excerpt && <p className="mt-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>}
          <span className="mt-2 block font-mono text-[11px] text-muted">{post.minutes} min read</span>
        </div>
        <ArrowUpRight className="hidden text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block" />
      </a>
    </li>
  );
}

function Skeleton() {
  return (
    <ul className="divide-y divide-line" aria-hidden>
      {[0, 1, 2].map((i) => (
        <li key={i} className="grid gap-2 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
          <div className="h-3 w-20 animate-pulse rounded bg-raised" />
          <div className="space-y-2">
            <div className="h-4 w-3/4 animate-pulse rounded bg-raised" />
            <div className="h-3 w-full animate-pulse rounded bg-raised" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Writing() {
  const { status, posts } = usePosts();

  return (
    <Section id="writing" title="Writing">
      <div className="rounded-xl border border-line bg-surface px-5 sm:px-7">
        {status === "loading" && <Skeleton />}

        {status === "ready" && posts.length > 0 && (
          <ul className="divide-y divide-line">
            {posts.map((p) => (
              <PostRow key={p.url} post={p} />
            ))}
          </ul>
        )}

        {(status === "error" || (status === "ready" && posts.length === 0)) && (
          <p className="py-10 text-center text-sm text-muted">
            Posts couldn't be loaded right now —{" "}
            <a className="link-u text-soft" href={profile.links.medium} target="_blank" rel="noopener noreferrer">
              read them on Medium
            </a>
            .
          </p>
        )}
      </div>

      <a
        href={profile.links.medium}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 text-sm text-soft transition-colors hover:text-accent"
      >
        <Medium width={16} height={16} /> All posts on Medium <ArrowUpRight />
      </a>
    </Section>
  );
}
