"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { COMPANY } from "@/data/site-data";

const PRIMARY_NAV = [
  { href: "/", label: "Accueil" },
  { href: "/catalogue", label: "Catalogue photos" },
  { href: "/verrieres", label: "Verrières" },
  { href: "/parois-de-douche", label: "Parois de douche" },
  { href: "/garde-corps", label: "Garde-corps" },
];

const SECONDARY_NAV = [
  { href: "/credences", label: "Crédences cuisine" },
  { href: "/dalles-de-sol", label: "Dalles de sol" },
  { href: "/depannage-vitrerie", label: "Dépannage & Miroirs" },
  { href: "/a-propos", label: "L'Atelier" },
  { href: "/contact", label: "Devis & Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(!isHome);
  const [open, setOpen] = useState(false);

  const closeMenu = useCallback(() => {
    setOpen(false);
    if (typeof document !== "undefined") {
      document.body.classList.remove("menu-open");
    }
  }, []);

  const openMenu = useCallback(() => {
    setOpen(true);
    if (typeof document !== "undefined") {
      document.body.classList.add("menu-open");
    }
  }, []);

  useEffect(() => {
    if (!isHome) {
      setScrolled(true);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 70);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeMenu]);

  const onLight = !isHome || scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          onLight
            ? "bg-[var(--light-cream)]/95 backdrop-blur-md border-b border-[var(--dark-cream)] shadow-xs"
            : "bg-gradient-to-b from-black/55 to-transparent"
        } ${open ? "opacity-0 pointer-events-none" : ""}`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 lg:px-10 py-3 lg:py-4 gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="Miroiterie des Collines — accueil"
          >
            <div className="bg-white/95 rounded-sm px-2 py-1 shadow-xs">
              <Image
                src="/images/logo/logo-simple.png"
                alt="Miroiterie des Collines"
                width={150}
                height={48}
                priority
                className="h-9 w-auto lg:h-11 object-contain"
              />
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-6" aria-label="Navigation principale">
            {[
              { href: "/catalogue", label: "Catalogue" },
              { href: "/verrieres", label: "Verrières" },
              { href: "/parois-de-douche", label: "Douches" },
              { href: "/garde-corps", label: "Garde-corps" },
              { href: "/credences", label: "Crédences" },
              { href: "/depannage-vitrerie", label: "Dépannage" },
            ].map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                    onLight
                      ? active
                        ? "text-[var(--forest-green)]"
                        : "text-[var(--dark-grey)] hover:text-[var(--forest-green)]"
                      : active
                        ? "text-[var(--accent-gold)]"
                        : "text-white/95 hover:text-[var(--accent-gold)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4 lg:gap-5 shrink-0">
            <a
              href={COMPANY.phoneHref}
              className={`hidden md:inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold tracking-[0.1em] transition-colors ${
                onLight
                  ? "text-[var(--dark-grey)] hover:text-[var(--forest-green)]"
                  : "text-white hover:text-[var(--accent-gold)]"
              }`}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              {COMPANY.phone}
            </a>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center whitespace-nowrap bg-[var(--accent-gold)] hover:bg-[var(--dark-grey)] text-[var(--dark-grey)] hover:text-[var(--accent-gold)] text-[11px] font-semibold tracking-[0.16em] uppercase px-5 py-3 transition-colors"
            >
              Devis gratuit
            </Link>

            <button
              type="button"
              onClick={openMenu}
              aria-label="Ouvrir le menu"
              className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase p-2 transition-colors ${
                onLight ? "text-[var(--dark-grey)]" : "text-white"
              }`}
            >
              <span className="hidden sm:inline">Menu</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Menu plein écran inspiré de Balmes */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-[var(--dark-grey)] text-[var(--light-cream)] flex flex-col justify-between p-6 md:p-12 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
        >
          <div className="flex items-center justify-between max-w-[1440px] w-full mx-auto">
            <Link href="/" onClick={closeMenu} className="bg-white/95 rounded-sm px-2.5 py-1.5">
              <Image
                src="/images/logo/logo-simple.png"
                alt="Miroiterie des Collines"
                width={150}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Fermer le menu"
              className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase text-white/80 hover:text-[var(--accent-gold)] p-2"
            >
              Fermer
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="max-w-[1200px] w-full mx-auto my-auto py-10 grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-[var(--accent-gold)] mb-6">
                Découvrir &amp; Réalisations
              </p>
              <ul className="space-y-4">
                {PRIMARY_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="font-serif text-3xl md:text-5xl hover:text-[var(--accent-gold)] transition-colors block"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <p className="text-[11px] tracking-[0.28em] uppercase text-[var(--accent-gold)] mb-6">
                  Prestations &amp; Atelier
                </p>
                <ul className="space-y-3">
                  {SECONDARY_NAV.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        className="font-serif text-2xl md:text-3xl text-white/85 hover:text-[var(--accent-gold)] transition-colors block"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-8 border-t border-white/15 text-sm text-white/75 space-y-1.5">
                <p className="text-white font-semibold">{COMPANY.name} — {COMPANY.manager}</p>
                <p>{COMPANY.address.full}</p>
                <p>
                  <a href={COMPANY.phoneHref} className="text-[var(--accent-gold)] hover:underline">
                    {COMPANY.phone}
                  </a>{" "}
                  ·{" "}
                  <a href={COMPANY.emailHref} className="hover:underline">
                    {COMPANY.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
