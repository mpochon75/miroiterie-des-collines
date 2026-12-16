import type { Metadata } from "next";
import PrestationTemplate from "@/components/PrestationTemplate";

export const metadata: Metadata = {
  title: "Verrières style atelier sur mesure en Drôme",
  description:
    "Fabrication et pose de verrières style atelier sur mesure à Génissieux et Romans-sur-Isère : cloisons vitrées, portes verrières et portes coulissantes suspendues.",
};

export default function VerrieresPage() {
  return (
    <PrestationTemplate
      eyebrow="Cloisons & lumière"
      title="Verrières style atelier sur mesure"
      subtitle="Laissez circuler la lumière naturelle tout en structurant vos espaces : cuisine, séjour, bureau ou salle de bains."
      heroImage="/images/catalogue/verrieres/verriere-01.jpg"
      heroAlt="Verrière intérieure style atelier sur mesure"
      introTitle="Des verrières dessinées selon vos volumes"
      paragraphs={[
        "Chaque verrière est fabriquée sur mesure dans notre atelier à Génissieux afin de s'adapter au millimètre à vos murs, murets, plafonds ou sous-pentes.",
        "Nous proposons des verrières fixes, des verrières avec porte battante ou porte coulissante suspendue, ainsi qu'un large choix de vitrages : verre clair, verre dépoli pour préserver l'intimité d'une salle de bains, ou verre texturé / armé.",
        "Nous intervenons sur l'ensemble de la Drôme des Collines (Romans-sur-Isère, Bourg-de-Péage, Valence, Tain-l'Hermitage) pour la prise de cotes et la pose complète.",
      ]}
      highlights={[
        { title: "100% sur mesure", detail: "Adaptation parfaite aux ouvertures existantes, angles et sous-pentes." },
        { title: "Vitrages au choix", detail: "Clair, extra-clair, dépoli acide, texturé ou feuilleté de sécurité." },
        { title: "Portes assorties", detail: "Portes verrières battantes ou coulissantes suspendues sur rail." },
        { title: "Pose soignée", detail: "Prise de cotes sur place et installation par notre équipe." },
      ]}
      categoryId="verrieres"
      faqs={[
        {
          question: "Peut-on installer une verrière dans une salle de bains ?",
          answer:
            "Oui, nous réalisons régulièrement des verrières de salle de bains (au-dessus d'une baignoire ou en séparation de suite parentale) avec des vitrages dépolis ou texturés et des joints adaptés à l'humidité.",
        },
        {
          question: "Quel vitrage choisir pour une verrière intérieure ?",
          answer:
            "Nous utilisons du verre de sécurité (feuilleté ou trempé) pour garantir la protection des occupants, déclinable en verre clair, dépoli ou décoratif.",
        },
      ]}
    />
  );
}
