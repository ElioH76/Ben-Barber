import Reveal from "@/components/Reveal";
import { openingHours, site } from "@/lib/site";

function PhoneIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow mb-5 justify-center">
              <span className="h-px w-8 bg-ember" />
              Contact
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display text-5xl text-paper sm:text-6xl">Passer nous voir</h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <div className="flex flex-col gap-3.5">
              <a href={site.phoneHref} className="group flex items-start gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-ember/60">
                <span className="mt-0.5 text-ember"><PhoneIcon /></span>
                <span className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-muted">Téléphone</span>
                  <span className="text-paper transition-colors group-hover:text-ember">{site.phone}</span>
                </span>
              </a>

              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-ember/60">
                <span className="mt-0.5 text-ember"><InstagramIcon /></span>
                <span className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-muted">Instagram</span>
                  <span className="text-paper transition-colors group-hover:text-ember">{site.instagramHandle}</span>
                </span>
              </a>

              <div className="flex items-start gap-4 rounded-xl border border-line bg-surface p-5">
                <span className="mt-0.5 text-ember"><PinIcon /></span>
                <span className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-muted">Adresse</span>
                  <span className="text-paper">{site.address.full}</span>
                </span>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-line bg-surface p-5">
                <span className="mt-0.5 text-ember"><ClockIcon /></span>
                <span className="flex w-full flex-col">
                  <span className="text-xs uppercase tracking-wider text-muted">Horaires</span>
                  <dl className="mt-2 flex flex-col gap-1.5">
                    {openingHours.map((h) => (
                      <div key={h.day} className="flex items-center justify-between gap-4 text-sm">
                        <dt className="text-paper/70">{h.day}</dt>
                        <dd className="font-medium text-paper">{h.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full min-h-[360px] overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Localisation de Ben Barber sur Google Maps"
                src={site.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full [filter:grayscale(1)_invert(0.92)_contrast(0.9)_hue-rotate(180deg)]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
