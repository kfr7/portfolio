import Reveal from "./Reveal";

export default function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative z-10 px-6 py-16 sm:py-20 scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <Reveal className="mb-10">
          <p className="eyebrow mb-2">{eyebrow}</p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
