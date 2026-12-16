import type { Metadata } from "next";
import PrestationTemplate from "@/components/PrestationTemplate";

export const metadata: Metadata = {
  title: "Dalles de sol en verre marchable en Drôme",
  description:
    "Conception et pose de dalles de sol en verre feuilleté marchable, puits de lumière intérieurs et dalles décoratives rétroéclairées LED en Drôme.",
};

export default function DallesSolPage() {
  return (
    <PrestationTemplate
      eyebrow="Architecture intérieure"
      title="Dalles de sol en verre marchable"
      subtitle="Créez des puits de lumière spectaculaires entre deux niveaux ou des décors rétroéclairés encastrés dans votre sol."
      heroImage="/images/catalogue/dalles-sol/dalle-01.jpg"
      heroAlt="Dalle de sol décorative en verre rétroéclairée LED"
      introTitle="Faites entrer la lumière zénithale dans vos pièces"
      paragraphs={[
        "La dalle de sol en verre feuilleté marchable permet d'éclairer naturellement un rez-de-chaussée, une cave ou une cage d'escalier depuis l'étage supérieur.",
        "Nous calculons et fabriquons des dalles tri-feuilletées haute résistance, en verre clair, dépoli ou antidérapant, ainsi que des dalles décoratives rétroéclairées par LED.",
      ]}
      highlights={[
        { title: "Haute sécurité", detail: "Verre tri-feuilleté calculé selon la portée et les charges d'exploitation." },
        { title: "Puits de lumière", detail: "Transmission lumineuse maximale vers les niveaux inférieurs." },
        { title: "Finition sur mesure", detail: "Verre clair, opale pour préserver l'intimité, ou sablage décoratif." },
        { title: "Éclairage LED", detail: "Intégration possible de rétroéclairage LED dans l'encadrement." },
      ]}
      categoryId="dalles-sol"
      faqs={[
        {
          question: "Peut-on marcher en toute sécurité sur une dalle de sol en verre ?",
          answer:
            "Oui, une dalle de sol est constituée d'un verre feuilleté épais (généralement triple feuilletage) dimensionné spécifiquement pour supporter le passage et le mobilier.",
        },
        {
          question: "Peut-on préserver l'intimité entre deux étages ?",
          answer:
            "Oui, nous pouvons intégrer un film opale ou dépoli à l'intérieur du feuilletage : la lumière passe, mais les silhouettes restent floutées.",
        },
      ]}
    />
  );
}
