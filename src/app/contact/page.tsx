import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Section, Eyebrow, SectionTitle, Hairline } from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import { COMPANY } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Contact & Devis gratuit",
  description:
    "Contactez la Miroiterie des Collines à Génissieux (26750). Téléphone 04 75 47 91 13 — contact@miroiteriedescollines.fr — Devis gratuit en Drôme des Collines.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ projet?: string }>;
}) {
  const params = await searchParams;
  const defaultProjet = params.projet ?? "";

  return (
    <>
      <PageHero
        eyebrow="Prendre contact"
        title="Parlons de votre projet"
        subtitle="Devis gratuit, prise de cotes sur place ou dépannage vitrerie en Drôme des Collines et alentours."
        image="/images/catalogue/garde-corps/garde-corps-04.jpg"
        alt="Garde-corps en verre feuilleté sur mesure"
      />

      <Section>
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <Eyebrow>Coordonnées</Eyebrow>
            <SectionTitle>
              {COMPANY.manager}
              <br />
              vous répond.
            </SectionTitle>
            <Hairline />
            <p className="text-sm md:text-base text-[var(--light-grey)] leading-relaxed">
              À votre disposition pour étudier votre projet sur mesure (verrière, paroi de douche,
              garde-corps, crédence, dalle de sol, miroir) ou intervenir rapidement pour un
              remplacement de vitrage cassé.
            </p>
            <div className="mt-6 p-5 bg-white border border-[var(--dark-cream)] text-xs text-[var(--light-grey)] leading-relaxed">
              <strong className="block text-[var(--dark-grey)] uppercase tracking-[0.16em] mb-1.5">
                Zone d’intervention
              </strong>
              {COMPANY.areaServed.join(" · ")}
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            <a
              href={COMPANY.phoneHref}
              className="block bg-white p-8 border border-[var(--dark-cream)] hover:border-[var(--forest-green)] transition-colors"
            >
              <p className="eyebrow mb-2">Téléphone</p>
              <p className="font-serif text-2xl text-[var(--dark-grey)]">{COMPANY.phone}</p>
              <p className="mt-2 text-xs text-[var(--light-grey)]">Appeler directement l’atelier</p>
            </a>

            <a
              href={COMPANY.emailHref}
              className="block bg-white p-8 border border-[var(--dark-cream)] hover:border-[var(--forest-green)] transition-colors"
            >
              <p className="eyebrow mb-2">Email</p>
              <p className="font-serif text-xl text-[var(--dark-grey)] break-all">
                {COMPANY.email}
              </p>
              <p className="mt-2 text-xs text-[var(--light-grey)]">Réponse rapide sous 24-48h</p>
            </a>

            <a
              href={COMPANY.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white p-8 border border-[var(--dark-cream)] hover:border-[var(--forest-green)] transition-colors sm:col-span-2"
            >
              <p className="eyebrow mb-2">Adresse de l’atelier</p>
              <p className="font-serif text-2xl text-[var(--dark-grey)]">
                {COMPANY.address.street}
                <br />
                {COMPANY.address.postalCode} {COMPANY.address.city}, {COMPANY.address.region}
              </p>
              <p className="mt-3 text-xs tracking-[0.18em] uppercase text-[var(--forest-green)] font-semibold">
                Ouvrir l’itinéraire dans Google Maps →
              </p>
            </a>
          </div>
        </div>
      </Section>

      <Section className="!pt-0">
        <ContactForm defaultProjet={defaultProjet} />
      </Section>
    </>
  );
}
