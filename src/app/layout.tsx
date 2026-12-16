import type { Metadata } from "next";
import { Cormorant_Garamond, Raleway } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import { COMPANY } from "@/data/site-data";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.url),
  title: {
    default: "Miroiterie des Collines | Vitrier & Miroitier sur mesure en Drôme (Génissieux, Romans)",
    template: "%s · Miroiterie des Collines",
  },
  description:
    "Miroiterie des Collines à Génissieux (Drôme) : verrières style atelier, parois de douche, garde-corps en verre, crédences laquées, dalles de sol et dépannage casse vitrage. Devis gratuit.",
  keywords: [
    "miroiterie Drôme",
    "vitrier Génissieux",
    "vitrier Romans-sur-Isère",
    "verrière atelier sur mesure Drôme",
    "paroi de douche sur mesure",
    "garde-corps verre Drôme",
    "crédence verre laqué",
    "dalle de sol en verre",
    "remplacement vitrage cassé Drôme des Collines",
    "Miroiterie des Collines",
  ],
  alternates: {
    canonical: "/",
    languages: { "fr-FR": "/" },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: COMPANY.url,
    title: "Miroiterie des Collines | Vitrerie & Miroiterie sur mesure en Drôme",
    description:
      "Fabrication en atelier et pose sur mesure : verrières, parois de douche, garde-corps, crédences, dalles de sol et dépannage vitrerie en Drôme des Collines.",
    siteName: COMPANY.name,
    images: [
      {
        url: "/images/catalogue/verrieres/verriere-01.jpg",
        width: 1200,
        height: 630,
        alt: "Verrière sur mesure réalisée par Miroiterie des Collines",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Miroiterie des Collines | Vitrerie & Miroiterie sur mesure en Drôme",
    description:
      "Verrières, parois de douche, garde-corps, crédences, dalles de sol et dépannage vitrerie à Génissieux & Romans-sur-Isère.",
    images: ["/images/catalogue/verrieres/verriere-01.jpg"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
      "@id": `${COMPANY.url}/#organization`,
      name: COMPANY.name,
      description:
        "Artisan vitrier-miroitier à Génissieux (Drôme). Fabrication sur mesure en atelier et pose de verrières, parois de douche, garde-corps, crédences, dalles de sol, miroirs et remplacement de vitrages cassés.",
      url: COMPANY.url,
      logo: `${COMPANY.url}/images/logo/logo-complet.png`,
      image: [
        `${COMPANY.url}/images/catalogue/verrieres/verriere-01.jpg`,
        `${COMPANY.url}/images/catalogue/garde-corps/garde-corps-01.jpg`,
        `${COMPANY.url}/images/catalogue/parois-douche/paroi-01.jpg`,
      ],
      telephone: "+33475479113",
      email: COMPANY.email,
      founder: {
        "@type": "Person",
        name: COMPANY.manager,
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY.address.street,
        postalCode: COMPANY.address.postalCode,
        addressLocality: COMPANY.address.city,
        addressRegion: COMPANY.address.region,
        addressCountry: "FR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: COMPANY.geo.lat,
        longitude: COMPANY.geo.lng,
      },
      areaServed: COMPANY.areaServed.map((city) => ({
        "@type": "Place",
        name: city,
      })),
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "8",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Prestations de miroiterie et vitrerie sur mesure",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Verrières style atelier sur mesure" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Parois et portes de douche sur mesure" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Garde-corps en verre feuilleté" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Crédences de cuisine en verre laqué" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Dalles de sol en verre marchable" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Dépannage vitrerie et remplacement de casse" } },
        ],
      },
      sameAs: [COMPANY.facebookUrl],
      priceRange: "€€",
    },
    {
      "@type": "WebSite",
      "@id": `${COMPANY.url}/#website`,
      url: COMPANY.url,
      name: COMPANY.name,
      inLanguage: "fr-FR",
      publisher: { "@id": `${COMPANY.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${raleway.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--light-cream)] text-[var(--dark-grey)] pb-[62px] lg:pb-0">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
