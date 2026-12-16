import type { Metadata } from "next";
import PrestationTemplate from "@/components/PrestationTemplate";

export const metadata: Metadata = {
  title: "Parois et portes de douche sur mesure en Drôme",
  description:
    "Conception et pose de parois de douche à l'italienne sur mesure, parois verrières et portes de douche en verre sécurit en Drôme des Collines.",
};

export default function ParoisDouchePage() {
  return (
    <PrestationTemplate
      eyebrow="Salle de bains"
      title="Parois et portes de douche sur mesure"
      subtitle="Parois à l'italienne toute hauteur, découpes sous pente ou modèles verrière atelier en verre sécurit."
      heroImage="/images/catalogue/parois-douche/paroi-01.jpg"
      heroAlt="Paroi de douche à l'italienne sur mesure en verre transparent"
      introTitle="L'étanchéité et l'élégance du verre sans contrainte"
      paragraphs={[
        "Fini les parois standards qui laissent passer les projections d'eau ou s'adaptent mal aux murs irréguliers. Nous réalisons vos parois et portes de douche sur mesure en verre trempé sécurit.",
        "Nos réalisations couvrent les parois à l'italienne toute hauteur posées bord à bord, les parois avec découpe sur muret ou sous pente de toit, ainsi que les parois de douche style verrière atelier à montants noirs.",
      ]}
      highlights={[
        { title: "Verre sécurit trempé", detail: "Haute résistance mécanique et thermique, bords polis avec précision." },
        { title: "Découpes complexes", detail: "Adaptation aux sous-pentes, murets et décrochés de carrelage." },
        { title: "Style épuré ou atelier", detail: "Fixation discrète par profilé minimaliste ou châssis noir style verrière." },
        { title: "Entretien facilité", detail: "Possibilité de traitement anticalcaire pour préserver la transparence." },
      ]}
      categoryId="parois-douche"
      faqs={[
        {
          question: "Quelle épaisseur de verre utilisez-vous pour une paroi de douche ?",
          answer:
            "Nous utilisons généralement du verre trempé sécurit de 8 mm ou 10 mm selon les dimensions et le type de fixation, garantissant rigidité et sécurité.",
        },
        {
          question: "Pouvez-vous poser une paroi de douche sous une pente de toit ?",
          answer:
            "Oui, la fabrication sur mesure permet de découper le verre exactement selon l'angle de votre plafond ou de votre muret.",
        },
      ]}
    />
  );
}
