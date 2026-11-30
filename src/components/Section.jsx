import Reveal from "./Reveal";

// Editorial numbering for the section eyebrows, keyed by section id.
const NUMBER = { about: "01", lab: "02", writing: "03", experience: "04", projects: "05", contact: "06" };

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="border-t border-line py-16 sm:py-20">
      <div className="container-x grid gap-6 md:grid-cols-[180px_1fr] md:gap-10">
        <Reveal>
          <h2 className="eyebrow pt-1">
            {NUMBER[id] && <span className="mr-2.5 text-accent">{NUMBER[id]}</span>}
            {title}
          </h2>
        </Reveal>
        <Reveal delay={90} className="min-w-0">
          {children}
        </Reveal>
      </div>
    </section>
  );
}
