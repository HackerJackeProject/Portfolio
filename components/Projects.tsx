import { contributions, projects } from "@/lib/content";
import { site } from "@/lib/site";

const link = "text-sm font-medium text-accent hover:underline";

const art = [
  // DoseLab: rule of three
  <g key="d"><text x="20" y="62">500 mg</text><text x="150" y="62">5 mL</text><text x="20" y="122">250 mg</text><text x="150" y="122" className="fill-accent">x mL</text><path d="M14 84h240" /></g>,
  // VeinVision: branching veins
  <path key="v" d="M130 0v34c0 24-52 28-56 62s-34 30-46 54M130 34c4 30 58 26 66 62s40 28 52 52M74 96c6 22 40 24 38 54M196 96c-14 18-42 20-40 54" />,
  // Cardiology: ECG
  <path key="c" d="M0 90h60q8-14 16 0h16l6 8 9-62 10 82 7-28h30q16-28 32 0h84" />,
];

export default function Projects() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((p, i) => (
        <article key={p.name} className={`group overflow-hidden rounded-2xl border border-line bg-panel transition hover:-translate-y-1 hover:border-accent/60 ${i === 0 ? "md:col-span-2 md:grid md:grid-cols-2" : "flex flex-col"}`}>
          <div className={`grid-paper grid min-h-44 place-items-center border-line ${i === 0 ? "border-b md:border-b-0 md:border-r" : "border-b"}`}>
            <svg aria-hidden viewBox="0 0 270 150" fill="none" strokeWidth="1.5" strokeLinecap="round" className="h-36 w-full max-w-72 stroke-accent/70 font-mono text-xl transition group-hover:stroke-accent [&_text]:fill-ink [&_text]:stroke-none [&_text.fill-accent]:fill-accent">
              {art[i]}
            </svg>
          </div>
          <div className="flex flex-1 flex-col p-7">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">{p.status}</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.name}</h3>
            <p className="mt-2 text-muted">{p.summary}</p>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-ink/80 marker:text-accent">
              {p.points.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
              {p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{s}</li>)}
            </ul>
            {p.note && <p className="mt-4 text-xs text-muted">{p.note}</p>}
            {p.repo && (
              <p className="mt-4"><a href={p.repo} target="_blank" rel="noopener noreferrer" className={link}>View source<span className="sr-only"> of {p.name}</span> ↗</a></p>
            )}
          </div>
        </article>
      ))}
      <article className="rounded-2xl border border-dashed border-line p-7 md:col-span-2">
        <h3 className="text-lg font-semibold">Open-source contributions</h3>
        {contributions.length ? (
          <ul className="mt-3 space-y-2">
            {contributions.map((c) => <li key={c.url}><a href={c.url} target="_blank" rel="noopener noreferrer" className={link}>{c.repo}: {c.title} ↗</a></li>)}
          </ul>
        ) : <p className="mt-2 text-muted">Merged pull requests will be listed here once verified.</p>}
        <p className="mt-4"><a href={site.github} target="_blank" rel="noopener noreferrer" className={link}>Follow my work on GitHub ↗</a></p>
      </article>
    </div>
  );
}
