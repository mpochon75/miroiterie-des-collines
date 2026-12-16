import Link from "next/link";
import Image from "next/image";
import { COMPANY } from "@/data/site-data";

const PRESTATIONS_LINKS = [
  { href: "/verrieres", label: "Verrières atelier" },
  { href: "/parois-de-douche", label: "Parois de douche" },
  { href: "/garde-corps", label: "Garde-corps" },
  { href: "/credences", label: "Crédences cuisine" },
  { href: "/dalles-de-sol", label: "Dalles de sol" },
  { href: "/depannage-vitrerie", label: "Dépannage & Miroirs" },
];

const DISCOVER_LINKS = [
  { href: "/catalogue", label: "Catalogue photos" },
  { href: "/a-propos", label: "L'Atelier" },
  { href: "/contact", label: "Demander un devis" },
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Confidentialité" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--dark-grey)] text-[var(--dark-cream)]">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10 pt-20 pb-12 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="inline-block bg-white rounded-sm px-3 py-2 mb-6">
            <Image
              src="/images/logo/logo-complet.png"
              alt="Miroiterie des Collines"
              width={180}
              height={64}
              className="h-12 w-auto object-contain"
            />
          </div>
          <p className="font-serif text-2xl leading-snug text-white mb-4">
            Le verre sur mesure,
            <br />
            façonné en Drôme des Collines.
          </p>
          <p className="text-sm text-[var(--dark-cream)]/80 max-w-sm leading-relaxed">
            Fabrication en atelier à Génissieux, pose soignée et dépannage rapide
            pour particuliers, professionnels et collectivités.
          </p>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-xs tracking-[0.24em] uppercase text-[var(--accent-gold)] mb-4">
            Savoir-faire
          </h3>
          <ul className="space-y-2.5 text-sm">
            {PRESTATIONS_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-xs tracking-[0.24em] uppercase text-[var(--accent-gold)] mb-4">
            Découvrir
          </h3>
          <ul className="space-y-2.5 text-sm">
            {DISCOVER_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h3 className="text-xs tracking-[0.24em] uppercase text-[var(--accent-gold)] mb-4">
            Nous contacter
          </h3>
          <address className="not-italic text-sm space-y-2.5">
            <p className="font-medium text-white">Gérant : {COMPANY.manager}</p>
            <p>
              <a href={COMPANY.phoneHref} className="hover:text-white text-base font-semibold">
                {COMPANY.phone}
              </a>
              <br />
              <a href={COMPANY.emailHref} className="hover:text-white">
                {COMPANY.email}
              </a>
            </p>
            <p className="text-[var(--dark-cream)]/80">
              {COMPANY.address.street}
              <br />
              {COMPANY.address.postalCode} {COMPANY.address.city}, {COMPANY.address.region}
            </p>
          </address>

          <div className="flex items-center gap-4 mt-6">
            <a
              href={COMPANY.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase border border-white/25 px-3.5 py-2 hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
            >
              Facebook
            </a>
            <a
              href={COMPANY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase border border-white/25 px-3.5 py-2 hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
            >
              Google Maps
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--dark-cream)]/65">
          <p>
            © {new Date().getFullYear()} {COMPANY.name} — Tous droits réservés.
          </p>
          <p>
            Génissieux · Romans-sur-Isère · Bourg-de-Péage · Valence · Drôme des Collines
          </p>
        </div>
      </div>
    </footer>
  );
}
