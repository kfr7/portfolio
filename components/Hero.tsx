import Image from "next/image";
import Reveal from "./Reveal";

const stats = [
  { value: "3+", label: "Years in industry" },
  { value: "SWE II", label: "at Attentive" },
  { value: "3.992", label: "GPA, UC Irvine CS" },
];

export default function Hero() {
  return (
    <section id="top" className="relative z-10 px-6 pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr,auto] gap-12 items-center">
        <Reveal>
          <p className="eyebrow mb-5">Software Engineer · Los Angeles</p>
          <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-ink mb-6">
            Kian Ranjbar
          </h1>
          <p className="text-lg sm:text-xl text-muted leading-relaxed max-w-2xl mb-9">
            I build reliable software end to end: distributed backend services, data
            infrastructure, AI-powered workflows, and the web interfaces people actually use.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="#experience"
              className="bg-accent text-bg font-medium px-5 py-2.5 rounded-lg text-sm hover:bg-accent/90 transition-colors"
            >
              View experience
            </a>
            <a
              href="#contact"
              className="border border-line text-ink px-5 py-2.5 rounded-lg text-sm hover:border-muted/60 transition-colors"
            >
              Get in touch
            </a>
            <a
              href="https://linkedin.com/in/kian-ranjbar-12685a20a"
              target="_blank"
              rel="noreferrer"
              className="border border-line text-muted px-5 py-2.5 rounded-lg text-sm hover:text-ink hover:border-muted/60 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/kfr7"
              target="_blank"
              rel="noreferrer"
              className="border border-line text-muted px-5 py-2.5 rounded-lg text-sm hover:text-ink hover:border-muted/60 transition-colors"
            >
              GitHub
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 max-w-lg gap-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-mono text-xl sm:text-2xl text-ink">{s.value}</dd>
                <dd className="text-xs text-muted mt-1">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto md:mx-0 order-first md:order-none">
          <div className="w-40 h-40 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border border-line">
            <Image
              src="/headshot.jpeg"
              alt="Kian Ranjbar"
              width={512}
              height={512}
              className="w-full h-full object-cover"
              priority
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
