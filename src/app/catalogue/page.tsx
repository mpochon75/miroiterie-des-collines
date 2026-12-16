import type { Metadata } from "next";
import CatalogueClient from "@/components/CatalogueClient";

export const metadata: Metadata = {
  title: "Catalogue photos & Réalisations sur mesure",
  description:
    "Découvrez le catalogue photos de la Miroiterie des Collines : verrières atelier, garde-corps en verre, parois de douche, crédences laquées, dalles de sol et miroirs en Drôme.",
};

export default function CataloguePage() {
  return <CatalogueClient />;
}
