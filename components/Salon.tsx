import Image from "next/image";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

function PinIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function Salon() {
  return (
    <section id="salon" className="py-24 sm:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Photo du salon */}
        <Reveal>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -bottom-4 -left-4 hidden h-full w-full rounded-2xl border-2 border-ember sm:block" />
            <div className="relative aspect-[1045/1506] overflow-hidden rounded-2xl">
              <Image
                src="/images/salon.png"
                alt="Le salon Ben Barber à Mannevillette : combles en bois, mur végétal et enseigne au néon"
                fill
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Texte */}
        <div>
          <Reveal>
            <p className="eyebrow mb-5">
              <span className="h-px w-8 bg-ember" />
              Le salon
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display text-5xl text-paper sm:text-6xl">
              Bienvenue dans
              <br />
              <span className="text-ember">l&apos;atelier</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/75">
              Sous les combles&nbsp;: charpente en bois, mur végétal et enseigne au
              néon. Un cadre chaleureux et intime, à des années-lumière des salons
              impersonnels.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Ici, on prend le temps&nbsp;: tu t&apos;installes, on discute, et on
              s&apos;occupe du reste.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm">
              <span className="text-ember"><PinIcon /></span>
              <span className="text-paper">{site.address.full}</span>
            </div>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Réserver un rendez-vous
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Voir l&apos;itinéraire
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
