import Image from "next/image";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex min-h-[100svh] items-end overflow-hidden pb-20 pt-32 sm:items-center sm:pb-0"
    >
      {/* Photo plein cadre */}
      <Image
        src="/images/hero.jpg"
        alt="L'intérieur du barbershop de Ben Barber"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* Overlays pour la lisibilité */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      <div className="noise absolute inset-0 opacity-[0.04] mix-blend-screen" />

      <div className="container-x relative">
        <Image
          src="/images/logo.png"
          alt=""
          aria-hidden="true"
          width={440}
          height={440}
          priority
          style={{ animationDelay: "0.05s" }}
          className="hero-rise mb-7 h-28 w-28 object-contain drop-shadow-[0_6px_30px_rgba(0,0,0,0.55)] sm:h-36 sm:w-36 lg:h-44 lg:w-44"
        />

        <p className="hero-rise eyebrow mb-6" style={{ animationDelay: "0.2s" }}>
          <span className="h-px w-8 bg-ember" />
          Barbier indépendant · {site.address.town}
        </p>

        <h1
          className="hero-rise display text-[clamp(3.5rem,13vw,11rem)] text-paper"
          style={{ animationDelay: "0.35s" }}
        >
          Ben
          <br />
          <span className="text-ember">Barber</span>
        </h1>

        <p
          className="hero-rise mt-7 max-w-xl text-lg leading-relaxed text-paper/85 sm:text-xl"
          style={{ animationDelay: "0.5s" }}
        >
          {site.tagline}
        </p>

        <div
          className="hero-rise mt-10 flex flex-col gap-4 sm:flex-row"
          style={{ animationDelay: "0.65s" }}
        >
          <a
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Réserver un rendez-vous
          </a>
          <a href="#prestations" className="btn btn-ghost">
            Voir les prestations
          </a>
        </div>

        {/* Mini infos de confiance */}
        <div
          className="hero-rise mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-paper/70"
          style={{ animationDelay: "0.8s" }}
        >
          <span className="flex items-center gap-2">
            <span className="text-ember">★★★★★</span> 5,0 · avis clients
          </span>
          <span className="hidden h-4 w-px bg-white/20 sm:block" />
          <span>Réservation en ligne 24h/24</span>
        </div>
      </div>

      <a
        href="#apropos"
        aria-label="Faire défiler"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
      >
        <svg className="scroll-hint h-6 w-6 text-paper/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </a>
    </section>
  );
}
