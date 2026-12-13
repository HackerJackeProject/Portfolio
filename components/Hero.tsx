import { projects } from "@/lib/content";
import { site } from "@/lib/site";

const button = "rounded-md px-5 py-2.5 text-sm font-medium transition-colors";

export default function Hero() {
  return (
    <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 py-20 md:py-28 lg:grid-cols-[1.4fr_1fr]">
      <div className="rise">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
          <span aria-hidden className="size-1.5 rounded-full bg-accent" />
          {site.availability}
        </p>
        <h1 className="text-5xl font-semibold tracking-tighter sm:text-6xl">{site.name}</h1>
        <p className="mt-4 text-lg text-ink/90">{site.headline}</p>
        <p className="mt-4 max-w-xl text-muted">{site.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className={`${button} bg-ink text-bg hover:bg-white/80`}>View Projects</a>
          <a href="#contact" className={`${button} border border-line hover:border-accent`}>Contact Me</a>
        </div>
        <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-muted">
          <span>{site.location}</span>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            GitHub / {site.alias} ↗
          </a>
        </p>
      </div>
      <div className="rise rounded-xl border border-line bg-panel font-mono text-sm [animation-delay:.15s]">
        <p className="border-b border-line px-5 py-3 text-muted">current work</p>
        <ul>
          {projects.map((p) => (
            <li key={p.name} className="border-b border-line px-5 py-4 last:border-0">
              <p>{p.name}</p>
              <p className="mt-1 text-xs text-accent">{p.status}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
