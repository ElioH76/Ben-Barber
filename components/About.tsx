import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section id="apropos" className="relative bg-coal py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Photo avec cadre décalé ember */}
        <Reveal className="order-1 lg:order-none">
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-2xl border-2 border-ember sm:block" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/portrait.jpg"
                alt="Ben, barbier, présentant une coupe terminée"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow mb-5">
              <span className="h-px w-8 bg-ember" />
              À propos
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display text-5xl text-paper sm:text-6xl">
              L&apos;histoire derrière
              <br />
              <span className="text-ember">Ben Barber</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/75">
              Jeune barbier autodidacte, passionné par le métier et le souci du
              détail. Chaque coupe est pensée pour mettre en valeur le style et la
              personnalité de chaque client.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-5 max-w-xl leading-relaxed text-muted">
              Pas de salon impersonnel&nbsp;: une vraie écoute, un travail propre et
              précis, et l&apos;ambition de faire mieux à chaque rendez-vous. C&apos;est
              ça, bosser à son compte avec passion.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              {[
                { k: "100%", v: "Autodidacte" },
                { k: "500+", v: "Coupes réalisées" },
                { k: "5,0", v: "Note clients" },
              ].map((stat) => (
                <div
                  key={stat.v}
                  className="rounded-xl border border-line bg-surface p-5"
                >
                  <dt className="display text-4xl text-ember">{stat.k}</dt>
                  <dd className="mt-2 text-xs uppercase tracking-wider text-muted">
                    {stat.v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
