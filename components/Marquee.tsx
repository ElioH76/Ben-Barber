const items = [
  "Coupe",
  "Dégradé",
  "Barbe",
  "Contours nets",
  "Rasoir",
  "Sur rendez-vous",
  "Travail soigné",
];

export default function Marquee() {
  // Doublé pour une boucle continue sans coupure
  const loop = [...items, ...items];

  return (
    <div className="marquee relative overflow-hidden border-y border-line bg-ember py-4 text-ink">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="display whitespace-nowrap px-6 text-xl sm:text-2xl">
              {item}
            </span>
            <span aria-hidden className="text-lg">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
