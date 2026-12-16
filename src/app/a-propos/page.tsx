import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Section, Eyebrow, SectionTitle, Hairline } from "@/components/Section";
import Reveal from "@/components/Reveal";
import Reviews from "@/components/Reviews";
import { COMPANY } from "@/data/site-data";

export const metadata: Metadata = {
  title: "L'Atelier & À propos — Frédéric Pochon",
  description:
    "Découvrez la Miroiterie des Collines à Génissieux (26750), dirigée par Frédéric Pochon : artisan vitrier-miroitier en Drôme des Collines.",
};

export default function AProposPage() {
  return (
    <>
      <PageHero
        eyebrow="L'Atelier à Génissieux"
        title="Savoir-faire artisanal & exigence du sur-mesure"
        subtitle="Dirigée par Frédéric Pochon, la Miroiterie des Collines met son expérience du verre au service de vos projets en Drôme et Ardèche."
        image="/images/catalogue/garde-corps/garde-corps-07.jpg"
        alt="Garde-corps vitré intérieur avec éclairage LED intégré"
      />

      <Section className="bg-[var(--light-cream)]">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden border border-[var(--dark-cream)]">
              <Image
                src="/images/catalogue/divers/divers-01.jpg"
                alt="Escalier complet avec marches en verre feuilleté réalisé par Miroiterie des Collines"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={120}>
            <Eyebrow>Notre histoire &amp; nos valeurs</Eyebrow>
            <SectionTitle>Frédéric Pochon, votre interlocuteur unique</SectionTitle>
            <Hairline />
            <div className="space-y-4 text-[var(--dark-grey)] leading-relaxed">
              <p>
                Installée au <strong>{COMPANY.address.full}</strong>, la Miroiterie des Collines
                accompagne les particuliers, les professionnels et les collectivités locales pour
                tous travaux de miroiterie, vitrerie et aménagement intérieur en verre.
              </p>
              <p>
                De la prise de cotes sur chantier à la fabrication sur mesure dans notre atelier,
                jusqu’à la pose finale, nous privilégions la précision, la qualité des matériaux
                (verre feuilleté, verre trempé sécurit, verre laqué) et la réactivité.
              </p>
              <p>
                Notre zone d’intervention couvre toute la <strong>Drôme des Collines</strong>{" "}
                (Génissieux, Romans-sur-Isère, Bourg-de-Péage, Peyrins, Mours-Saint-Eusèbe),
                l’agglomération de Valence et l’Ardèche limitrophe.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/catalogue" className="btn-primary">
                Voir nos réalisations
              </Link>
              <Link href="/contact" className="btn-secondary">
                Nous contacter
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      <Reviews />
    </>
  );
}
