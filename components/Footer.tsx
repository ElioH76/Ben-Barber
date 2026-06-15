import Logo from "@/components/Logo";
import { site } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-black">
      <div className="container-x py-16">
        <div className="flex flex-col items-center gap-8 text-center">
          <Logo size="md" />

          <p className="display text-3xl text-paper sm:text-4xl">
            Le détail fait <span className="text-ember">la différence.</span>
          </p>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-sm text-paper/70 transition-colors hover:text-ember">
              Instagram
            </a>
            <a href={site.phoneHref} className="text-sm text-paper/70 transition-colors hover:text-ember">
              Téléphone
            </a>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-paper/70 transition-colors hover:text-ember">
              Réservation
            </a>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-8 text-xs text-muted sm:flex-row">
          <p>© {year} {site.name}. Tous droits réservés.</p>
          <p>{site.address.full}</p>
        </div>
      </div>
    </footer>
  );
}
