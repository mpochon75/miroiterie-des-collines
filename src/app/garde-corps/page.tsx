import type { Metadata } from "next";
import PrestationTemplate from "@/components/PrestationTemplate";

export const metadata: Metadata = {
  title: "Garde-corps en verre feuilleté sur mesure en Drôme",
  description:
    "Pose de garde-corps en verre feuilleté pour terrasses, piscines, balcons et mezzanines en Drôme des Collines. Profilé au sol, potelets ou éclairage LED.",
};

export default function GardeCorpsPage() {
  return (
    <PrestationTemplate
      eyebrow="Sécurité & transparence"
      title="Garde-corps en verre feuilleté"
      subtitle="Protégez vos terrasses, piscines, balcons et mezzanines sans jamais obstruer la vue."
      heroImage="/images/catalogue/garde-corps/garde-corps-01.jpg"
      heroAlt="Garde-corps en verre feuilleté sans cadre sur terrasse"
      introTitle="La sécurité conforme aux normes, la légèreté en plus"
      paragraphs={[
        "Le garde-corps en verre feuilleté de sécurité offre une protection durable tout en conservant une transparence totale sur votre jardin, votre piscine ou votre paysage.",
        "Nous installons des garde-corps tout verre sans cadre encastrés dans un profilé aluminium au sol, des garde-corps sur potelets inox, ainsi que des garde-corps intérieurs de mezzanine ou d'escalier — avec possibilité d'éclairage LED intégré dans la tranche du verre.",
      ]}
      highlights={[
        { title: "Verre feuilleté trempé", detail: "Double vitrage feuilleté haute sécurité conforme aux normes en vigueur." },
        { title: "Tout verre sans cadre", detail: "Pose sur sabot ou profilé de sol pour un rendu architectural épuré." },
        { title: "Piscines & terrasses", detail: "Résistance aux intempéries, UV et chocs, avec portillons sécurisés." },
        { title: "Option LED intégrée", detail: "Mise en valeur lumineuse de la tranche du verre pour vos intérieurs." },
      ]}
      categoryId="garde-corps"
      faqs={[
        {
          question: "Un garde-corps en verre sans cadre est-il vraiment solide ?",
          answer:
            "Oui, nous utilisons du verre feuilleté trempé de forte épaisseur (ex. 88/4 ou 1010/4 selon la configuration) fixé dans un profilé aluminium certifié, répondant aux normes de sécurité.",
        },
        {
          question: "Réalisez-vous les garde-corps de piscine avec portillon ?",
          answer:
            "Oui, nous concevons des clôtures et garde-corps de piscine en verre avec portillon à fermeture sécurisée.",
        },
      ]}
    />
  );
}
