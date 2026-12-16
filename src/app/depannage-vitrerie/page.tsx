import type { Metadata } from "next";
import PrestationTemplate from "@/components/PrestationTemplate";

export const metadata: Metadata = {
  title: "Dépannage vitrerie, remplacement de casse & miroirs en Drôme",
  description:
    "Remplacement rapide de vitres cassées, double vitrage, vitrines, pose de grands vitrages avec engin de levage, miroirs et escaliers en verre à Génissieux et Romans.",
};

export default function DepannageVitreriePage() {
  return (
    <PrestationTemplate
      eyebrow="Intervention rapide & agencement"
      title="Dépannage vitrerie, remplacement de casse & miroirs"
      subtitle="Fourniture et pose en remplacement de casse pour particuliers, professionnels et collectivités locales, ainsi que miroirs et agencements sur mesure."
      heroImage="/images/catalogue/divers/divers-05.jpg"
      heroAlt="Pose de vitrage grand format en hauteur avec mini-grue à ventouse"
      introTitle="Réactivité pour vos dépannages, précision pour vos agencements"
      paragraphs={[
        "L'activité principale de la Miroiterie des Collines est la fourniture et la pose en remplacement de casse de tout type de produits verriers auprès des particuliers, des commerces, des entreprises et des collectivités locales.",
        "Nous sommes équipés pour intervenir sur les vitrages simples, doubles vitrages isolants, vitrines de magasins et baies grand format en hauteur grâce à nos moyens de levage à ventouse.",
        "Nous réalisons également tous vos projets de miroirs sur mesure (miroirs muraux, miroirs façon verrière atelier), marches d'escalier en verre feuilleté et impression numérique sur verre.",
      ]}
      highlights={[
        { title: "Remplacement de casse", detail: "Simple vitrage, double vitrage, verre feuilleté et vitrines." },
        { title: "Levage grand format", detail: "Pose en hauteur et vitrages lourds avec mini-grue à ventouse." },
        { title: "Miroirs sur mesure", detail: "Miroirs muraux, miroirs atelier multipanneaux, découpes spéciales." },
        { title: "Pros & collectivités", detail: "Intervention rapide pour commerces, bureaux et bâtiments publics." },
      ]}
      categoryId="divers"
      faqs={[
        {
          question: "Intervenez-vous pour un bris de glace pris en charge par l'assurance ?",
          answer:
            "Oui, nous établissons un devis détaillé conforme aux demandes des assurances habitation ou professionnelles et procédons au remplacement du vitrage.",
        },
        {
          question: "Pouvez-vous remplacer un double vitrage avec de la buée à l'intérieur ?",
          answer:
            "Oui, lorsque le joint d'étanchéité d'un double vitrage est rompu, nous remplaçons uniquement le vitrage isolant tout en conservant votre menuiserie existante.",
        },
      ]}
    />
  );
}
