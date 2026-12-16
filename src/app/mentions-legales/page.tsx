import type { Metadata } from "next";
import { Section, Eyebrow, SectionTitle, Hairline } from "@/components/Section";
import { COMPANY } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site de la Miroiterie des Collines à Génissieux (26750).",
};

export default function MentionsLegalesPage() {
  return (
    <Section className="pt-32">
      <div className="max-w-3xl mx-auto">
        <Eyebrow>Informations légales</Eyebrow>
        <SectionTitle>Mentions légales</SectionTitle>
        <Hairline />

        <div className="space-y-8 text-sm text-[var(--dark-grey)] leading-relaxed">
          <div>
            <h3 className="font-serif text-2xl mb-2">1. Éditeur du site</h3>
            <p>
              Le site <strong>miroiteriedescollines.fr</strong> est édité par{" "}
              <strong>{COMPANY.name}</strong>, représentée par son gérant{" "}
              <strong>{COMPANY.manager}</strong>.
              <br />
              Adresse : {COMPANY.address.full}
              <br />
              Téléphone : {COMPANY.phone}
              <br />
              Email : {COMPANY.email}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl mb-2">2. Propriété intellectuelle</h3>
            <p>
              L’ensemble des contenus présents sur ce site (textes, photographies de réalisations,
              logos, éléments graphiques) est la propriété exclusive de {COMPANY.name}. Toute
              reproduction ou représentation sans autorisation préalable est interdite.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl mb-2">3. Données personnelles</h3>
            <p>
              Les informations recueillies via les prises de contact sont destinées uniquement à
              l’établissement de devis et au suivi de votre demande. Conformément au RGPD, vous
              pouvez exercer vos droits d’accès, de rectification ou de suppression en écrivant à{" "}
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
