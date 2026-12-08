import Reveal from "./Reveal";
import Section from "./Section";

const links = [
  { label: "Email", value: "kianranjbar7@gmail.com", href: "mailto:kianranjbar7@gmail.com" },
  { label: "LinkedIn", value: "in/kian-ranjbar", href: "https://linkedin.com/in/kian-ranjbar-12685a20a" },
  { label: "GitHub", value: "github.com/kfr7", href: "https://github.com/kfr7" },
];

export default function Contact() {
  return (
    <>
      <Section id="contact" eyebrow="Contact" title="Let's work together">
        <Reveal>
          <p className="text-muted leading-relaxed max-w-2xl mb-8">
            I&apos;m open to conversations about new projects, engineering roles, and interesting
            problems. The fastest way to reach me is email.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                className="card p-5 group"
              >
                <p className="eyebrow mb-1.5">{l.label}</p>
                <p className="text-ink text-sm truncate group-hover:text-accent transition-colors">
                  {l.value}
                </p>
              </a>
            ))}
          </div>

          <a
            href="mailto:kianranjbar7@gmail.com"
            className="inline-block bg-accent text-bg font-medium px-6 py-3 rounded-lg text-sm hover:bg-accent/90 transition-colors"
          >
            Email me
          </a>
        </Reveal>
      </Section>

      <footer className="relative z-10 px-6 py-10 border-t border-line">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted">
          <p>© {new Date().getFullYear()} Kian Ranjbar</p>
          <p>Los Angeles, CA</p>
        </div>
      </footer>
    </>
  );
}
