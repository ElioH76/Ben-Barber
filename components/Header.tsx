"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Le logo de la nav n'apparaît qu'une fois le hero (et son grand emblème) dépassé
      setPastHero(y > window.innerHeight * 0.8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-ink/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="container-x flex items-center justify-between py-3.5">
        <a
          href="#accueil"
          aria-label="Ben Barber — accueil"
          className={`transition-all duration-500 hover:opacity-80 ${
            pastHero
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-1 opacity-0"
          }`}
        >
          <Logo size="sm" />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative text-sm font-medium text-paper/80 transition-colors hover:text-paper"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-ember transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary hidden md:inline-flex"
        >
          Réserver
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-10 w-10 items-center justify-center md:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-6 flex-col gap-[5px]">
            <span className={`h-0.5 w-full bg-paper transition-all duration-300 ${open ? "translate-y-[7px] rotate-45 bg-ember" : ""}`} />
            <span className={`h-0.5 w-full bg-paper transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-full bg-paper transition-all duration-300 ${open ? "-translate-y-[7px] -rotate-45 bg-ember" : ""}`} />
          </div>
        </button>
      </nav>

      {/* Panneau mobile */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-ink/98 backdrop-blur-lg transition-all duration-500 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex flex-1 flex-col items-center justify-center gap-7">
          {navLinks.map((link, i) => (
            <li
              key={link.href}
              style={{ transitionDelay: open ? `${100 + i * 70}ms` : "0ms" }}
              className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="display text-4xl text-paper transition-colors hover:text-ember"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li
            style={{ transitionDelay: open ? `${100 + navLinks.length * 70}ms` : "0ms" }}
            className={`mt-4 transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
          >
            <a
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn btn-primary"
            >
              Réserver un rendez-vous
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
