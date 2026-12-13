import { site } from "@/lib/site";

const beat = "h60q10-16 20 0h22l7 8 10-92 11 116 9-32h38q22-34 44 0h79";
const button = "rounded-full px-6 py-3 text-sm font-medium transition";

export default function Hero() {
  return (
    <div className="relative overflow-hidden border-b border-line">
      <div aria-hidden className="grid-paper absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_75%)]" />
      <div className="relative mx-auto max-w-6xl px-5 pb-40 pt-36 md:pt-44">
        <p className="rise inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-xs text-muted">
          <span aria-hidden className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_2px] shadow-accent" />
          {site.availability} · {site.location}
        </p>
        <h1 className="rise mt-8 text-[clamp(3.6rem,13vw,10rem)] font-semibold leading-[.88] tracking-[-.06em] [animation-delay:.08s]">
          Bilal<br /><span className="text-accent">Eljihani</span>
        </h1>
        <div className="rise mt-10 grid gap-8 [animation-delay:.16s] md:grid-cols-2 md:items-end">
          <div>
            <p className="text-xl">{site.headline}</p>
            <p className="mt-3 max-w-md text-muted">{site.intro}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <a href="#projects" className={`${button} bg-ink text-bg hover:bg-accent`}>View Projects</a>
            <a href="#contact" className={`${button} border border-line hover:border-accent`}>Contact Me</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className={`${button} text-muted hover:text-ink`}>GitHub ↗</a>
          </div>
        </div>
      </div>
      <svg aria-hidden viewBox="0 0 1600 140" preserveAspectRatio="xMidYMid slice" className="absolute inset-x-0 bottom-0 h-28 w-full">
        <path d={`M0 100${beat.repeat(6)}h0`} fill="none" className="stroke-accent/20" strokeWidth="2" />
        <path d={`M0 100${beat.repeat(6)}h0`} pathLength={1000} fill="none" className="sweep stroke-accent" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
