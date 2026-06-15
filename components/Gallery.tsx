import Image from "next/image";
import Reveal from "@/components/Reveal";
import { gallery } from "@/lib/site";

export default function Gallery() {
  return (
    <section id="galerie" className="bg-coal py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <p className="eyebrow mb-5">
                <span className="h-px w-8 bg-ember" />
                Galerie
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display text-5xl text-paper sm:text-6xl">
                Le travail
                <br />
                parle de lui-même
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160}>
            <p className="max-w-sm text-muted">
              Fades, contours et barbes&nbsp;: quelques réalisations récentes prises
              sur le fauteuil.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {gallery.map((item, i) => (
            <Reveal key={item.src} delay={(i % 3) * 80}>
              <figure
                className={`group relative overflow-hidden rounded-xl ${
                  i % 5 === 0 ? "row-span-2 aspect-[3/4] md:aspect-[3/5]" : "aspect-square sm:aspect-[4/5]"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                <figcaption className="absolute inset-x-0 bottom-0 flex translate-y-1 items-end justify-between p-4 opacity-90 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="display text-lg text-paper">{item.label}</span>
                  <span className="rounded-full bg-ember px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-ink">
                    {item.tag}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
