import Reveal from "@/components/Reveal";
import { services, site } from "@/lib/site";

export default function Services() {
  return (
    <section id="prestations" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="eyebrow mb-5">
                <span className="h-px w-8 bg-ember" />
                Prestations
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display text-5xl text-paper sm:text-6xl">
                Le menu
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <p className="max-w-sm text-muted">
              Des tarifs clairs, pas de surprise. Clique sur une prestation pour
              réserver directement.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-line">
          {services.map((service, i) => (
            <Reveal key={service.name} delay={i * 60}>
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-5 border-b border-line py-7 transition-colors duration-300 hover:bg-surface sm:gap-8 sm:px-4"
              >
                <span className="display w-10 text-2xl text-line transition-colors duration-300 group-hover:text-ember sm:text-3xl">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="display text-2xl text-paper transition-colors duration-300 group-hover:text-ember sm:text-3xl">
                      {service.name}
                    </h3>
                    {service.featured && (
                      <span className="rounded-full bg-ember px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-ink">
                        Populaire
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 max-w-md text-sm text-muted">
                    {service.description}
                  </p>
                </div>

                <div className="hidden w-24 text-right text-sm text-muted sm:block">
                  {service.duration}
                </div>

                <div className="flex items-center gap-4">
                  <span className="display text-2xl text-paper sm:text-3xl">
                    {service.price}
                  </span>
                  <svg
                    className="h-5 w-5 -translate-x-2 text-ember opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
