export default function Section({ id, index, title, lead, children }: { id: string; index: string; title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div data-reveal>
        <p className="font-mono text-xs uppercase tracking-[.3em] text-accent">{index}</p>
        <h2 id={`${id}-title`} className="mt-3 text-4xl font-semibold tracking-tighter md:text-5xl">{title}</h2>
        {lead && <p className="mt-4 max-w-xl text-muted">{lead}</p>}
      </div>
      <div data-reveal className="mt-10">{children}</div>
    </section>
  );
}
