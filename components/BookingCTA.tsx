import Image from "next/image";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export default function BookingCTA() {
  return (
    <section id="reservation" className="relative overflow-hidden py-28 sm:py-36">
      <Image
        src="/images/cta.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-ink/85" />
      <div className="noise absolute inset-0 opacity-[0.04]" />

      <div className="container-x relative text-center">
        <Reveal>
          <p className="eyebrow mb-6 justify-center">
            <span className="h-px w-8 bg-ember" />
            Réservation
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="display mx-auto max-w-4xl text-balance text-5xl text-paper sm:text-7xl">
            Prends ton rendez-vous en{" "}
            <span className="text-ember">quelques secondes</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-6 max-w-xl text-paper/70">
            Réservation en ligne 24h/24. Compatible Calendly &amp; Planity.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-10">
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary px-10 py-4 text-base"
            >
              Réserver maintenant
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
