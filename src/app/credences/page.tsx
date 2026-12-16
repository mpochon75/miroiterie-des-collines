import type { Metadata } from "next";
import PrestationTemplate from "@/components/PrestationTemplate";

export const metadata: Metadata = {
  title: "Crédences de cuisine en verre laqué sur mesure en Drôme",
  description:
    "Crédences de cuisine en verre laqué sur mesure à Génissieux et Romans-sur-Isère : découpes pour prises électriques, hottes et pose sans joint.",
};

export default function CredencesPage() {
  return (
    <PrestationTemplate
      eyebrow="Cuisine & décoration"
      title="Crédences de cuisine en verre laqué"
      subtitle="Un habillage mural lumineux, hygiénique et facile à nettoyer, découpé au millimètre pour votre cuisine."
      heroImage="/images/catalogue/credences/credence-01.jpg"
      heroAlt="Crédence de cuisine en verre laqué beige sur mesure"
      introTitle="Des crédences continues, sans joints encrassés"
      paragraphs={[
        "Le verre laqué est le matériau idéal pour protéger les murs de votre cuisine des éclaboussures et de la chaleur tout en apportant profondeur et brillance.",
        "Nous réalisons vos crédences d'un seul tenant ou en grands panneaux, avec des découpes précises pour les prises électriques, interrupteurs, hottes et meubles hauts.",
      ]}
      highlights={[
        { title: "Teintes sur mesure", detail: "Large palette de coloris laqués ou impression numérique sur verre." },
        { title: "Découpes précises", detail: "Encoches pour prises, interrupteurs et contour de hotte." },
        { title: "Hygiène parfaite", detail: "Surface lisse non poreuse, nettoyage rapide en un coup d'éponge." },
        { title: "Résistance chaleur", detail: "Verre trempé laqué adapté à l'arrière des plaques de cuisson." },
      ]}
      categoryId="credences"
      faqs={[
        {
          question: "Le verre laqué résiste-t-il à la chaleur derrière une plaque de cuisson ?",
          answer:
            "Oui, nous utilisons du verre trempé laqué spécialement conçu pour résister aux écarts de température derrière les plaques à induction, vitrocéramiques ou gaz.",
        },
        {
          question: "Pouvez-vous intégrer les découpes pour nos prises électriques ?",
          answer:
            "Oui, nous relevons l'emplacement exact de chaque prise et interrupteur lors de la prise de cotes pour effectuer les découpes en atelier avant la trempe.",
        },
      ]}
    />
  );
}
