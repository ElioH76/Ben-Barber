import Reveal from "@/components/Reveal";
import { testimonials } from "@/lib/site";

function Stars() {
  return (
    <div className="flex gap-0.5 text-ember" aria-label="Note 5 sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="avis" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow mb-5 justify-center">
              <span className="h-px w-8 bg-ember" />
              Avis clients
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display text-5xl text-paper sm:text-6xl">
              Ils sont passés sur le fauteuil
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border border-line bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:border-ember/60">
                <span className="display pointer-events-none absolute -right-2 -top-6 text-8xl text-ember/15">
                  ”
                </span>
                <Stars />
                <blockquote className="flex-1 text-paper/80">
                  <p className="leading-relaxed">{t.text}</p>
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-line pt-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ember font-display text-lg text-ink">
                    {t.name.charAt(0)}
                  </span>
                  <span className="text-sm font-semibold text-paper">{t.name}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
