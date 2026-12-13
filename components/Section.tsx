export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 py-20 md:grid-cols-[12rem_1fr]">
        <h2 id={`${id}-title`} className="text-xl font-semibold tracking-tight">{title}</h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
