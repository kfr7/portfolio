import Image from "next/image";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      <Reveal>
        <article className="card overflow-hidden grid md:grid-cols-2">
          <a
            href="https://annasangels.charity"
            target="_blank"
            rel="noopener noreferrer"
            className="block border-b md:border-b-0 md:border-r border-line group"
          >
            <Image
              src="/annasangels-site.jpg"
              alt="Screenshot of the Anna's Angels website"
              width={1200}
              height={750}
              className="w-full h-full object-cover object-top group-hover:opacity-90 transition-opacity"
            />
          </a>

          <div className="p-6 sm:p-8 flex flex-col">
            <p className="eyebrow mb-3">Live site · Design &amp; development</p>
            <h3 className="text-xl font-semibold text-ink mb-3">Anna&apos;s Angels</h3>
            <p className="text-muted text-sm leading-relaxed mb-4">
              Website for the volunteer initiative I co-founded with my family in 2014, which
              brings Christmas gifts, a holiday dinner, and a posada party to 100+ children at an
              orphanage in Tijuana every December.
            </p>
            <p className="text-muted text-sm leading-relaxed mb-6">
              I designed and built the site end to end: a bilingual English/Spanish experience,
              donation tiers linked to the GoFundMe campaign, volunteer and gift sign-up, a photo
              gallery and past-years archive, deployed on Vercel with a custom domain.
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {["Next.js", "React", "TypeScript", "Tailwind CSS", "i18n (EN/ES)", "Vercel"].map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>

            <a
              href="https://annasangels.charity"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center gap-2 text-sm text-accent hover:text-accent/80 transition-colors"
            >
              annasangels.charity <span aria-hidden>↗</span>
            </a>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
