import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Engineering across the stack">
      <div className="grid md:grid-cols-[1.4fr,1fr] gap-10">
        <Reveal className="space-y-5 text-muted leading-relaxed">
          <p>
            I&apos;m a software engineer at <span className="text-ink">Attentive</span>, where I
            design and build distributed services and data infrastructure, focused on alerting,
            observability, and the AI agents that run on top of them. My work spans Kotlin services,
            GraphQL APIs, ClickHouse performance, and the product UI.
          </p>
          <p>
            Before Attentive I spent two and a half years at{" "}
            <span className="text-ink">Brandboom</span>, a B2B wholesale marketplace, owning features
            from database schema to UI. There I shipped LLM-powered products, third-party integrations
            with platforms like Shopify, data pipelines covering 100K+ retailers, and the test and
            deployment infrastructure that kept releases safe.
          </p>
          <p>
            I care about systems that hold up in production: clear architecture, sound data models,
            and code that the next engineer can understand. I use AI tooling heavily, but I keep a
            firm grasp of the infrastructure and data underneath it, because that is what makes the
            result reliable.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card p-6">
            <p className="eyebrow mb-4">Education</p>
            <p className="text-ink font-medium">University of California, Irvine</p>
            <p className="text-muted text-sm mt-1">
              B.S. Computer Science, Information Management &amp; Data Analytics
            </p>
            <div className="flex justify-between text-sm mt-4 pt-4 border-t border-line">
              <span className="text-muted">Sep 2020 – Dec 2023</span>
              <span className="font-mono text-ink">GPA 3.992</span>
            </div>
          </div>
          <div className="card p-6 mt-4">
            <p className="eyebrow mb-4">Languages</p>
            <p className="text-muted text-sm">English and Spanish, both fluent</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
