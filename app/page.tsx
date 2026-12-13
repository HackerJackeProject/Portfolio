import ContactForm from "@/components/ContactForm";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Section from "@/components/Section";
import { skills } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Section id="about" title="About">
        <div className="max-w-2xl space-y-4 text-muted">
          <p className="text-lg text-ink">I am an independent software developer and healthcare technology enthusiast.</p>
          <p>I am currently studying Operating Room Nursing (LPIBO) at Université Mohammed VI des Sciences de la Santé (UM6SS). That gives me a close view of the healthcare settings my software is meant for.</p>
          <p>I care about practical development, problem-solving, software testing, open-source contribution and healthcare technology.</p>
        </div>
      </Section>
      <Section id="projects" title="Featured projects"><Projects /></Section>
      <Section id="skills" title="Technical skills">
        <dl className="grid gap-8 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="font-medium">{s.group}</dt>
              <dd className="mt-2 text-muted">{s.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section id="education" title="Education">
        <p className="font-mono text-sm text-accent">2024–2028 · Currently studying</p>
        <h3 className="mt-2 text-lg font-semibold">Licence en Infirmier du Bloc Opératoire (LPIBO)</h3>
        <p className="text-muted">Université Mohammed VI des Sciences de la Santé (UM6SS)</p>
      </Section>
      <Section id="contact" title="Contact">
        <p className="text-lg">I am open to freelance work, collaborations and healthcare technology projects.</p>
        <ul className="my-6 space-y-2 text-muted">
          <li>Email: {site.email ? <a className="text-accent" href={`mailto:${site.email}`}>{site.email}</a> : "professional address coming soon"}</li>
          <li>GitHub: <a className="break-all text-accent" href={site.github} target="_blank" rel="noopener noreferrer">{site.github.replace("https://", "")}</a></li>
          <li>LinkedIn: {site.linkedin ? <a className="text-accent" href={site.linkedin} target="_blank" rel="noopener noreferrer">View profile</a> : "profile coming soon"}</li>
        </ul>
        <ContactForm />
      </Section>
    </>
  );
}
