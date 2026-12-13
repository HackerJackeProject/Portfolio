import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import SignalLab from "@/components/SignalLab";
import { skills } from "@/lib/content";
import { site } from "@/lib/site";

const about = [
  ["Practical development", "Working software over slideware: build a prototype, then improve it."],
  ["Testing first", "Automated tests and debugging, so results can be checked and not just trusted."],
  ["Close to the clinic", "Operating Room Nursing studies keep the work tied to real healthcare settings."],
];

export default function Home() {
  return (
    <>
      <Reveal />
      <Hero />
      <Section id="about" index="01 / About" title="Code, with a clinical view."
        lead="I am an independent software developer and healthcare technology enthusiast, currently studying Operating Room Nursing (LPIBO) at UM6SS. I care about problem-solving, software testing and open-source contribution.">
        <ul className="grid gap-4 md:grid-cols-3">
          {about.map(([t, d]) => (
            <li key={t} className="border-t border-accent/50 pt-5">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="lab" index="02 / Live demo" title="Find the heartbeat."
        lead="Add noise, change the heart rate and watch each processing step pick out the beats. It runs entirely in your browser.">
        <SignalLab />
        <p className="mt-3 text-xs text-muted">Simplified Pan-Tompkins method on a synthetic signal. Educational demo, not for clinical diagnosis.</p>
      </Section>
      <Section id="projects" index="03 / Work" title="Featured projects"><Projects /></Section>
      <Section id="skills" index="04 / Toolkit" title="Technical skills">
        <dl>
          {skills.map((s) => (
            <div key={s.group} className="grid gap-3 border-t border-line py-6 md:grid-cols-[16rem_1fr]">
              <dt className="font-medium">{s.group}</dt>
              <dd className="flex flex-wrap gap-2">
                {s.items.map((x) => <span key={x} className="rounded-full border border-line bg-panel px-4 py-1.5 text-sm text-muted transition hover:border-accent hover:text-ink">{x}</span>)}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="education" index="05 / Path" title="Education">
        <div className="rounded-2xl border border-line bg-panel p-8">
          <p className="font-mono text-sm text-accent">2024–2028 · Currently studying</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">Licence en Infirmier du Bloc Opératoire (LPIBO)</h3>
          <p className="mt-1 text-muted">Université Mohammed VI des Sciences de la Santé (UM6SS)</p>
        </div>
      </Section>
      <Section id="contact" index="06 / Contact" title="Let's build something." lead="I am open to freelance work, collaborations and healthcare technology projects.">
        <div className="grid gap-10 md:grid-cols-[1fr_1.6fr]">
          <ul className="space-y-5 text-muted">
            <li><span className="block font-mono text-xs text-accent">EMAIL</span>{site.email ? <a href={`mailto:${site.email}`} className="hover:text-ink">{site.email}</a> : "Professional address coming soon"}</li>
            <li><span className="block font-mono text-xs text-accent">GITHUB</span><a className="break-all hover:text-ink" href={site.github} target="_blank" rel="noopener noreferrer">{site.github.replace("https://", "")}</a></li>
            <li><span className="block font-mono text-xs text-accent">LINKEDIN</span>{site.linkedin ? <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">View profile</a> : "Profile coming soon"}</li>
          </ul>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
