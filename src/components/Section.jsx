export default function Section({ id, title, children }) {
  return (
    <section id={id} className="border-t border-line py-16 sm:py-20">
      <div className="container-x grid gap-6 md:grid-cols-[180px_1fr] md:gap-10">
        <h2 className="eyebrow pt-1">{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
