import type { Metadata } from "next";
import { Section, Eyebrow, SectionTitle, Hairline } from "@/components/Section";
import { COMPANY } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité et protection des données de la Miroiterie des Collines.",
};

export default function ConfidentialitePage() {
  return (
    <Section className="pt-32">
      <div className="max-w-3xl mx-auto">
        <Eyebrow>Protection des données</Eyebrow>
        <SectionTitle>Politique de confidentialité</SectionTitle>
        <Hairline />

        <div className="space-y-8 text-sm text-[var(--dark-grey)] leading-relaxed">
          <div>
            <h3 className="font-serif text-2xl mb-2">Collecte des données</h3>
            <p>
              Ce site vitrine ne dépose aucun cookie publicitaire ou de suivi tiers. Les données
              que vous transmettez volontairement par email ou téléphone (nom, coordonnées,
              description de votre projet) sont utilisées exclusivement pour répondre à votre
              demande de devis ou d’intervention.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl mb-2">Conservation &amp; droits</h3>
            <p>
              Vos données ne sont jamais revendues ni cédées à des tiers. Pour toute question ou
              demande de suppression, contactez-nous à{" "}
              <a href={COMPANY.emailHref} className="underline text-[var(--forest-green)]">
                {COMPANY.email}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
