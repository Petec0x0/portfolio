import { profile } from "../content";
import { Socials } from "./Hero";
import Section from "./Section";

export default function Contact() {
  return (
    <>
      <Section id="contact" title="Contact">
        <p className="mb-5 max-w-xl text-soft">
          Want to talk about a finding, Android research or working together? Email is the best way to reach me.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a href={`mailto:${profile.email}`} className="link-u text-lg text-ink">
            {profile.email}
          </a>
          <Socials />
        </div>
      </Section>

      <footer className="border-t border-line">
        <div className="container-x py-8 font-mono text-xs text-muted">
          <span className="text-accent">~/</span>
          {profile.handle}
        </div>
      </footer>
    </>
  );
}
