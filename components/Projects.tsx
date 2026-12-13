import { contributions, projects } from "@/lib/content";
import { site } from "@/lib/site";

const link = "text-sm text-accent hover:underline";

export default function Projects() {
  return (
    <div className="space-y-5">
      {projects.map((p) => (
        <article key={p.name} className="rounded-xl border border-line bg-panel p-6 transition-colors hover:border-accent/50">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <span className="font-mono text-xs text-accent">{p.status}</span>
          </div>
          <p className="mt-2 text-muted">{p.summary}</p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-ink/85 marker:text-muted">
            {p.points.map((x) => <li key={x}>{x}</li>)}
          </ul>
          <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
            {p.stack.map((s) => <li key={s} className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted">{s}</li>)}
          </ul>
          {p.note && <p className="mt-4 text-sm text-muted">{p.note}</p>}
          {p.repo && (
            <p className="mt-4">
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className={link}>
                View source<span className="sr-only"> of {p.name}</span> ↗
              </a>
            </p>
          )}
        </article>
      ))}
      <article className="rounded-xl border border-dashed border-line p-6">
        <h3 className="text-lg font-semibold">Open-source contributions</h3>
        {contributions.length ? (
          <ul className="mt-3 space-y-2">
            {contributions.map((c) => (
              <li key={c.url}><a href={c.url} target="_blank" rel="noopener noreferrer" className={link}>{c.repo}: {c.title} ↗</a></li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-muted">Merged pull requests will be listed here once verified.</p>
        )}
        <p className="mt-4">
          <a href={site.github} target="_blank" rel="noopener noreferrer" className={link}>Follow my work on GitHub ↗</a>
        </p>
      </article>
    </div>
  );
}
